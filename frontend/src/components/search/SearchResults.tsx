import React from 'react'

	export default function SearchResults({ items, onPick }: { items: any[]; onPick: (s: string) => void }) {
	  if (!items || items.length === 0) return null

	  return (
	    <ul className="mt-2 w-full glass rounded-lg overflow-hidden shadow-sm">
	      {items.map((it, idx) => {
	        // items from weatherapi.com search usually have 'name' and 'region' or 'country'
	        const name = it.name || it.title || it[0] || JSON.stringify(it)
	        const subtitle = it.region || it.country || it[1] || ''
	        return (
	          <li
	            key={idx}
	            className="px-3 py-3 hover:bg-white/6 cursor-pointer flex items-center justify-between transition"
	            onClick={() => onPick(name)}
	          >
	            <div>
	              <div className="font-medium text-white">{name}</div>
	              {subtitle && <div className="text-xs text-white/70">{subtitle}</div>}
	            </div>
	            <div className="text-xs text-white/60">Select</div>
	          </li>
	        )
	      })}
	    </ul>
	  )
	}