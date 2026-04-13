<?php

namespace App\Http\Controllers;

use App\Models\Snippet;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SnippetController extends Controller
{
    public function __construct()
    {
        $this->authorizeResource(Snippet::class, 'snippet');
    }

    public function index()
    {
        $activeTeamId = session('active_team_id');
        $query = Snippet::with('user')->where('user_id', auth()->id());
        if ($activeTeamId) {
            $query->where('team_id', $activeTeamId);
        }
        $snippets = $query->latest()->get();

        return Inertia::render('Snippets/Index', ['snippets' => $snippets]);
    }

    public function create()
    {
        return Inertia::render('Snippets/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'code' => 'required|string',
            'language' => 'required|string|max:50',
        ]);
        $validated['user_id'] = auth()->id();
        Snippet::create($validated);
        return redirect()->route('snippets.index');
    }

    public function edit(Snippet $snippet)
    {
        return Inertia::render('Snippets/Edit', ['snippet' => $snippet]);
    }

    public function update(Request $request, Snippet $snippet)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'code' => 'required|string',
            'language' => 'required|string|max:50',
        ]);
        $snippet->update($validated);
        return redirect()->route('snippets.index');
    }

    public function destroy(Snippet $snippet)
    {
        $snippet->delete();
        return redirect()->route('snippets.index');
    }
}
