import React, { useState } from 'react'
import { FiSearch } from 'react-icons/fi'
import SearchResults from './SearchResults'
import { useSearch } from '../../hooks/useSearch'

type Props = { onSearch: (q: string) => void }

export default function SearchBar({ onSearch }: Props) {
	const { query, setQuery, loading, results } = useSearch()
	const [input, setInput] = useState('')

	function submit(e?: React.FormEvent) {
		e?.preventDefault()
		const q = input.trim()
		if (q) onSearch(q)
	}

	function pick(name: string) {
		setInput(name)
		onSearch(name)
	}

	return (
		<div className="w-full">
			<form onSubmit={submit} className="relative">
				<div className="flex items-center gap-3">
					<div className="relative flex-1 glass rounded-lg px-3 py-2 flex items-center gap-2">
						<span className="text-white/70"><FiSearch /></span>
						<input
							aria-label="Search city"
							className="w-full bg-transparent placeholder:text-white/60 focus:outline-none focus:ring-0 text-white"
							placeholder="Search city, e.g. London"
							value={input || query}
							onChange={(e) => { setInput(e.target.value); setQuery(e.target.value) }}
						/>
						<button
							type="submit"
							aria-label="Search"
							className="ml-2 inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gradient-to-r from-primary to-accent text-white text-sm shadow hover:scale-105 transition-transform shine-cta"
						>
							Search
						</button>
					</div>
					<button type="button" onClick={() => { setInput(''); setQuery(''); }} className="text-sm text-white/60 hover:text-white transition">Clear</button>
				</div>
			</form>

			{loading && <div className="text-sm text-white/60 mt-2">Searching...</div>}
			<SearchResults items={results} onPick={pick} />
		</div>
	)
}