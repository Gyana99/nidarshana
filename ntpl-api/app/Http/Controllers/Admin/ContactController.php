<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactUs;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Throwable;

/** Read-only access to Contact Us enquiries for authenticated admins. */
class ContactController extends Controller
{
    private const PAGE_SIZES = [10, 25, 50, 100];

    /**
     * GET /admin/contacts?search=&from=YYYY-MM-DD&to=YYYY-MM-DD&page=1&per_page=10
     */
    public function index(Request $request)
    {
        $validator = Validator::make($request->query(), [
            'search' => 'nullable|string|max:100',
            'from' => 'nullable|date_format:Y-m-d',
            'to' => 'nullable|date_format:Y-m-d',
            'page' => 'nullable|integer|min:1',
            'per_page' => 'nullable|integer|in:' . implode(',', self::PAGE_SIZES),
        ]);

        if ($validator->fails()) {
            return response()->json(['status' => false, 'message' => 'Invalid filter values.', 'errors' => $validator->errors()], 422);
        }

        $search = trim((string) $request->query('search', ''));
        $from = $request->query('from');
        $to = $request->query('to');
        $perPage = (int) $request->query('per_page', 10);
        $page = (int) $request->query('page', 1);

        if ($from && $to && $from > $to) {
            return response()->json(['status' => false, 'message' => 'The "From" date must be on or before the "To" date.'], 422);
        }

        try {
            $query = ContactUs::query();

            if ($search !== '') {
                $like = '%' . addcslashes($search, '\\%_') . '%';
                $query->where(function ($q) use ($like) {
                    $q->where('full_name', 'like', $like)
                        ->orWhere('email', 'like', $like)
                        ->orWhere('mobile_no', 'like', $like)
                        ->orWhere('service', 'like', $like);
                });
            }
            if ($from) {
                $query->where('created_at', '>=', $from . ' 00:00:00');
            }
            if ($to) {
                $query->where('created_at', '<=', $to . ' 23:59:59');
            }

            $total = (clone $query)->count();
            $lastPage = max(1, (int) ceil($total / $perPage));
            $page = min($page, $lastPage);

            $rows = $query->orderByDesc('created_at')->orderByDesc('id')
                ->skip(($page - 1) * $perPage)->take($perPage)
                ->get();

            $offset = ($page - 1) * $perPage;
            $data = $rows->values()->map(fn (ContactUs $c, $i) => $this->summary($c) + ['sl_no' => $offset + $i + 1]);

            return response()->json([
                'status' => true,
                'data' => $data,
                'meta' => [
                    'total' => $total,
                    'overall_total' => ContactUs::count(),
                    'page' => $page,
                    'per_page' => $perPage,
                    'last_page' => $lastPage,
                    'from' => $total ? $offset + 1 : 0,
                    'to' => $offset + $rows->count(),
                ],
            ]);
        } catch (Throwable $e) {
            Log::error('Admin contact list failed', ['error' => $e->getMessage()]);
            return response()->json(['status' => false, 'message' => 'Unable to load enquiries right now. Please try again.'], 500);
        }
    }

    /** GET /admin/contacts/{id} */
    public function show($id)
    {
        try {
            $contact = ContactUs::find((int) $id);
        } catch (Throwable $e) {
            Log::error('Admin contact view failed', ['error' => $e->getMessage()]);
            return response()->json(['status' => false, 'message' => 'Unable to load this enquiry right now.'], 500);
        }

        if (!$contact) {
            return response()->json(['status' => false, 'message' => 'Enquiry not found.'], 404);
        }

        return response()->json([
            'status' => true,
            'data' => $this->summary($contact, false) + ['message' => $contact->message],
        ]);
    }

    private function summary(ContactUs $c, bool $preview = true): array
    {
        $row = [
            'id' => $c->id,
            'name' => $c->full_name,
            'email' => $c->email,
            'phone' => $c->mobile_no,
            'service' => $c->service,
            'location' => $c->location,
            'created_at' => $c->created_at ? $c->created_at->toIso8601String() : null,
        ];
        if ($preview) {
            $row['message_preview'] = Str::limit(preg_replace('/\s+/u', ' ', (string) $c->message), 90);
        }
        return $row;
    }
}
