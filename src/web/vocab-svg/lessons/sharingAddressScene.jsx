import React from 'react'
import { VocabSvgCanvas } from '../VocabVectorPrimitives'

const ink='#465968',outline={stroke:ink,strokeWidth:2,strokeLinejoin:'round',strokeLinecap:'round'}
export default function SharingAddressScene({numberOnly=false}){
 const highlight='#aa795c'
 return <VocabSvgCanvas bg="#e4e9d8">
  <path d="M0 131h304v61H0Z" fill="#c1b396"/>
  <path d="M10 135H292" fill="none" stroke="#eeebd5" strokeWidth="3"/>
  <path d="M32 65h99v65H32Z" fill="#e9d9b9" {...outline}/>
  <path d="M26 67l55-38 59 38Z" fill="#b9806b" {...outline}/>
  <rect x="47" y="87" width="23" height="22" rx="2" fill="#a1b7ad" {...outline}/>
  <path d="M58 88v20m-11-9h22" stroke="#eae4ce" strokeWidth="1.4"/>
  <path d="M83 82h25v48H83Z" fill="#8c9b8c" {...outline}/>
  <circle cx="100" cy="105" r="2" fill="#dacc9e" />
  <rect x="111" y="87" width="18" height="14" rx="2" fill={numberOnly?highlight:'#839f96'} {...outline}/>
  <text x="120" y="97" fontSize="10" fontWeight="720" textAnchor="middle" fill="#fff0d7">42</text>
  {numberOnly&&<path d="M153 92h-20m6-4-6 4 6 4" fill="none" stroke={highlight} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>}
  <rect x="146" y="75" width="139" height="70" rx="7" fill="#f0e5c9" {...outline}/>
  <path d="M146 78l68 40 71-40" fill="none" stroke="#bdab8b" strokeWidth="1.4"/>
  <rect x="156" y="101" width="118" height="21" rx="4" fill={numberOnly?'#f2e8d0':'#dbc3a5'}/>
  <text x="215" y="115" textAnchor="middle" fill={ink} fontSize="12.5" fontFamily="system-ui,sans-serif" fontWeight="620"
    data-example-address="42 Cedar Lantern Way">42 Cedar Lantern Way</text>
  {!numberOnly&&<path d="M158 124v3h114v-3" fill="none" stroke={highlight} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>}
 </VocabSvgCanvas>
}
