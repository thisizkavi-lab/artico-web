import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 57: Fish, whales, and sea creatures (44 terms)
   Geometric & Animated Vector Illustrations - viewBox="0 0 304 192"
   ========================================================================== */

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Marine mammals (11 terms)
     ======================================================================== */
  'blue whale': (uid) => (
    <VocabSvgCanvas bg="#dbeafe">
      <defs>
        <linearGradient id={`${uid}-bw-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="45%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
        <linearGradient id={`${uid}-bw-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="62%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#93c5fd" />
        </linearGradient>
      </defs>

      {/* Ocean column below surface y=42 */}
      <rect x="0" y="42" width="304" height="150" fill={`url(#${uid}-bw-sea)`} />
      <path
        d="M 0 42 Q 38 36 76 42 T 152 42 T 228 42 T 304 42"
        stroke="#ffffff"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Tall vertical blowhole column spout above surface */}
      <g className="vv-anim-steam">
        <path d="M 82 40 C 80 26 72 16 64 12" stroke="#2563eb" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 86 40 L 86 10" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
        <path d="M 90 40 C 92 26 100 16 108 12" stroke="#2563eb" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="86" cy="9" r="3.5" fill="#93c5fd" />
      </g>

      {/* Tiny distant reference fish far below to show colossal whale scale */}
      <g opacity="0.55">
        <path d="M 196 164 Q 204 160 212 164 L 217 160 L 217 168 L 212 164 Q 204 168 196 164 Z" fill="#bae6fd" />
        <path d="M 222 170 Q 229 167 236 170 L 240 167 L 240 173 L 236 170 Q 229 173 222 170 Z" fill="#bae6fd" />
      </g>

      {/* Full-span streamlined Blue Whale facing left */}
      <g className="vv-box vv-anim-float">
        {/* Main colossal streamlined body + tiny far-back dorsal fin */}
        <path
          d="M 20 94 C 20 82 46 72 84 68 C 134 63 184 65 218 70 L 226 59 L 232 72 C 248 76 262 81 272 84 L 290 68 C 292 78 288 85 280 88 C 288 91 292 98 290 108 L 272 92 C 254 98 214 110 166 116 C 122 124 72 126 38 112 C 25 106 20 100 20 94 Z"
          fill={`url(#${uid}-bw-body)`}
          {...ST}
        />

        {/* Pale pleated ventral throat pouch */}
        <path
          d="M 23 97 C 44 100 88 99 138 96 C 142 108 126 118 96 121 C 64 123 36 114 23 97 Z"
          fill="#dbeafe"
          stroke="#1e2f47"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Longitudinal ventral throat pleats */}
        <path d="M 29 102 C 56 105 94 104 132 101" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 35 107 C 62 110 96 109 128 106" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 44 112 C 68 115 96 114 120 111" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 56 117 C 76 119 96 118 110 116" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" />

        {/* Mottled slate-blue skin spots */}
        <ellipse cx="118" cy="79" rx="6" ry="2.6" fill="#93c5fd" opacity="0.55" />
        <ellipse cx="142" cy="76" rx="8" ry="3" fill="#93c5fd" opacity="0.5" />
        <ellipse cx="168" cy="82" rx="6.5" ry="2.5" fill="#93c5fd" opacity="0.55" />
        <ellipse cx="194" cy="79" rx="5.5" ry="2.4" fill="#93c5fd" opacity="0.5" />
        <ellipse cx="154" cy="91" rx="7" ry="2.6" fill="#bae6fd" opacity="0.45" />

        {/* Upper jaw line + calm eye + tapered pectoral flipper */}
        <path d="M 21 95 C 40 97 58 96 72 93" {...ST_THIN} />
        <circle cx="62" cy="88" r="2.8" fill="#1e2f47" />
        <circle cx="61" cy="87" r="1" fill="#ffffff" />
        <path
          d="M 106 102 C 118 120 134 136 146 142 C 138 126 128 112 122 101 Z"
          fill="#2563eb"
          {...ST}
        />
        <path d="M 48 75 C 92 68 148 68 198 73" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
      </g>
    </VocabSvgCanvas>
  ),

  'dolphin': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-dlp-top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>

      {/* Soft sunlit clouds */}
      <path d="M 38 42 A 12 12 0 0 1 60 36 A 14 14 0 0 1 86 42 Z" fill="#ffffff" opacity="0.85" />
      <path d="M 218 34 A 10 10 0 0 1 236 30 A 12 12 0 0 1 258 34 Z" fill="#ffffff" opacity="0.85" />

      {/* Sparkling turquoise sea at base */}
      <path
        d="M 0 138 Q 38 128 76 138 T 152 138 T 228 138 T 304 138 L 304 192 L 0 192 Z"
        fill="#0ea5e9"
      />
      <path
        d="M 0 154 Q 44 144 88 154 T 176 154 T 264 154 T 304 152 L 304 192 L 0 192 Z"
        fill="#0284c7"
      />
      <path
        d="M 18 142 Q 56 134 94 142 M 184 144 Q 224 136 264 144"
        stroke="#bae6fd"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="vv-anim-wave"
      />

      {/* Entry & exit splash droplets */}
      <path d="M 68 132 Q 60 116 52 122 M 78 130 Q 76 114 70 112" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="48" cy="116" r="3" fill="#ffffff" />
      <circle cx="244" cy="122" r="3.2" fill="#ffffff" />
      <path d="M 228 132 Q 238 118 248 126" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />

      {/* Leaping Bottlenose Dolphin */}
      <g className="vv-box vv-anim-bounce">
        {/* Back pectoral flipper */}
        <path d="M 182 92 C 192 108 202 118 208 122 C 196 116 184 106 176 96 Z" fill="#0369a1" {...ST_THIN} />

        {/* Unified arched dolphin body + swept falcate dorsal fin + rounded melon + bottle beak */}
        <path
          d="M 62 116 L 42 104 C 46 114 52 120 58 122 C 52 126 48 134 48 142 L 68 124 C 86 100 106 84 126 78 C 134 54 128 36 120 32 C 144 34 156 50 160 74 C 188 76 210 88 224 104 L 244 112 C 247 113 246 119 240 119 L 218 115 C 208 116 198 112 188 106 C 156 88 114 92 72 124 Z"
          fill={`url(#${uid}-dlp-top)`}
          {...ST}
        />

        {/* Crisp cream-white belly sweep */}
        <path
          d="M 70 123 C 108 94 154 88 194 106 C 204 110 212 114 220 115 C 208 116 198 112 188 106 C 156 88 114 92 70 123 Z"
          fill="#f8fafc"
        />
        <path
          d="M 74 118 C 112 88 158 84 202 104 C 212 109 224 113 240 118 L 218 115 C 208 116 198 112 188 106 C 156 88 114 92 72 124 Z"
          fill="#f8fafc"
        />
        {/* Re-stroke clean outer belly & beak contour */}
        <path
          d="M 68 124 C 110 92 154 88 188 106 C 198 112 208 116 218 115 L 240 119 C 246 119 247 113 244 112 L 224 104"
          fill="none"
          {...ST}
        />

        {/* Foreground sleek pectoral flipper */}
        <path
          d="M 164 96 C 166 114 160 128 150 134 C 150 120 152 106 156 95 Z"
          fill="#0284c7"
          {...ST}
        />

        {/* Cheerful dolphin smile + bright eye + specular arc */}
        <path d="M 243 115 C 232 113 223 110 216 106" {...ST_THIN} />
        <circle cx="212" cy="98" r="3" fill="#1e2f47" />
        <circle cx="211" cy="97" r="1.1" fill="#ffffff" />
        <path d="M 94 94 C 110 82 126 78 142 76 M 164 78 C 182 80 198 86 210 93" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'humpback whale': (uid) => (
    <VocabSvgCanvas bg="#0369a1">
      <defs>
        <linearGradient id={`${uid}-hb-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-hb-sea)`} />

      {/* Sunbeams from surface */}
      <polygon points="48,0 92,0 138,192 78,192" fill="#ffffff" opacity="0.1" />
      <polygon points="154,0 198,0 256,192 198,192" fill="#ffffff" opacity="0.08" />

      {/* Rising bubble stream */}
      <circle cx="246" cy="58" r="4" fill="#bae6fd" opacity="0.7" className="vv-anim-steam" />
      <circle cx="256" cy="42" r="2.8" fill="#e0f2fe" opacity="0.8" className="vv-anim-steam-2" />

      {/* Banking Humpback Whale with giant scalloped white wing-like pectoral flippers */}
      <g className="vv-box vv-anim-float">
        {/* Far white wing flipper */}
        <path
          d="M 178 72 C 194 42 214 24 226 18 C 228 24 222 34 218 40 C 214 48 204 64 192 78 Z"
          fill="#e2e8f0"
          {...ST}
        />

        {/* Tail flukes with serrated trailing margin */}
        <path
          d="M 56 142 L 26 130 C 30 140 38 147 48 150 C 42 158 40 168 42 176 L 64 152 Z"
          fill="#1e293b"
          {...ST}
        />
        <path d="M 32 136 L 42 142 M 45 168 L 52 158" stroke="#f8fafc" strokeWidth="2" strokeLinecap="round" />

        {/* Robust arched dark charcoal-navy body + distinct dorsal hump */}
        <path
          d="M 54 144 C 76 122 96 98 118 82 L 122 72 L 132 76 C 158 60 190 48 228 46 C 242 46 252 51 254 58 C 254 68 236 86 206 102 C 172 120 132 132 94 142 C 78 146 64 148 54 144 Z"
          fill="#1e293b"
          {...ST}
        />

        {/* White-and-pale-slate pleated throat & belly */}
        <path
          d="M 252 60 C 246 74 224 92 194 107 C 166 121 136 130 108 136 C 134 118 168 98 206 78 C 226 68 242 62 252 60 Z"
          fill="#f8fafc"
          {...ST_THIN}
        />
        <path d="M 242 68 C 216 84 184 102 150 116" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 234 77 C 208 93 178 109 144 122" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 222 88 C 198 102 172 115 142 127" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />

        {/* Signature knobby head tubercles along snout */}
        <circle cx="214" cy="48" r="2.3" fill="#475569" stroke="#1e2f47" strokeWidth="1.3" />
        <circle cx="225" cy="46" r="2.5" fill="#475569" stroke="#1e2f47" strokeWidth="1.3" />
        <circle cx="236" cy="47" r="2.4" fill="#475569" stroke="#1e2f47" strokeWidth="1.3" />
        <circle cx="245" cy="50" r="2.1" fill="#475569" stroke="#1e2f47" strokeWidth="1.3" />

        {/* Eye + mouth crease */}
        <path d="M 253 57 C 234 61 216 68 202 74" {...ST_THIN} />
        <circle cx="204" cy="68" r="2.8" fill="#f8fafc" />
        <circle cx="204" cy="68" r="1.5" fill="#0f172a" />

        {/* Iconic EXTRA-LONG scalloped white wing pectoral flipper (1/3 body length!) */}
        <path
          d="M 168 96 C 176 118 188 144 206 168 C 210 172 215 170 213 163 C 209 156 214 152 209 145 C 205 139 209 134 204 127 C 199 120 202 114 196 107 C 191 100 186 94 182 90 Z"
          fill="#ffffff"
          {...ST}
        />
        <path d="M 176 98 C 186 122 196 144 207 162" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'killer whale': () => (
    <VocabSvgCanvas bg="#dbeafe">
      {/* Subpolar ocean backdrop */}
      <path d="M 24 68 L 48 38 L 74 68 Z" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.6" />
      <path d="M 56 68 L 76 46 L 98 68 Z" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.6" />
      <rect x="0" y="68" width="304" height="124" fill="#0369a1" />
      <path d="M 0 68 Q 38 62 76 68 T 152 68 T 228 68 T 304 68" stroke="#bae6fd" strokeWidth="2.6" />

      {/* Bold Jet-Black & Stark-White Orca (Killer Whale) */}
      <g className="vv-box vv-anim-float">
        {/* Towering tall triangular dorsal fin (orca mast) */}
        <path
          d="M 134 78 L 128 20 C 144 34 154 56 160 78 Z"
          fill="#0f172a"
          {...ST}
        />

        {/* Sleek powerful body */}
        <path
          d="M 38 112 L 20 96 C 24 108 30 115 36 118 C 30 123 26 132 26 142 L 48 122 C 78 102 114 76 164 76 C 210 76 248 88 268 104 C 273 108 272 115 264 118 C 242 128 206 132 166 128 C 122 124 80 122 48 122 Z"
          fill="#0f172a"
          {...ST}
        />

        {/* Pale grey saddle patch right behind dorsal fin */}
        <path
          d="M 112 88 C 122 80 134 80 140 86 C 134 93 120 95 112 88 Z"
          fill="#cbd5e1"
        />

        {/* Crisp white chin, chest, belly, and upward rear flank lobe */}
        <path
          d="M 267 113 C 250 125 216 130 176 127 C 136 125 98 122 72 120 C 90 115 106 104 122 104 C 134 104 136 115 124 118 C 154 119 186 116 214 108 C 236 103 254 106 267 113 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Iconic stark-white oval post-ocular eye patch */}
        <ellipse
          cx="228"
          cy="91"
          rx="13"
          ry="5.5"
          transform="rotate(10 228 91)"
          fill="#ffffff"
        />

        {/* Eye & glossy highlight */}
        <circle cx="246" cy="98" r="2.4" fill="#ffffff" />
        <circle cx="246.5" cy="98" r="1.3" fill="#0f172a" />
        <path d="M 168 82 C 194 82 218 86 238 92" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />

        {/* Broad rounded paddle-shaped black pectoral flipper */}
        <path
          d="M 188 116 C 186 136 174 150 160 148 C 152 146 156 130 170 115 Z"
          fill="#0f172a"
          {...ST}
        />
      </g>
    </VocabSvgCanvas>
  ),

  'otter': () => (
    <VocabSvgCanvas bg="#99f6e4">
      {/* Gentle turquoise cove water + concentric surface ripples */}
      <rect width="304" height="192" fill="#2dd4bf" opacity="0.35" />
      <ellipse cx="154" cy="112" rx="122" ry="38" fill="none" stroke="#ffffff" strokeWidth="2.2" opacity="0.7" className="vv-anim-wave" />
      <ellipse cx="154" cy="112" rx="98" ry="27" fill="#14b8a6" opacity="0.28" />

      {/* Floating kelp fronds at edges */}
      <path d="M 22 172 Q 34 148 24 128 Q 40 138 38 164 Z" fill="#0f766e" opacity="0.65" />
      <path d="M 278 48 Q 266 68 282 86 Q 262 78 266 54 Z" fill="#0f766e" opacity="0.65" />

      {/* Sea Otter floating on its back holding a pink scallop shell on its tummy */}
      <g className="vv-box vv-anim-float">
        {/* Plump tapered tail on left */}
        <path
          d="M 88 112 C 64 114 44 110 36 104 C 44 97 66 96 90 100 Z"
          fill="#7c4a27"
          {...ST}
        />

        {/* Two webbed dark-brown hind feet sticking up out of water */}
        <path
          d="M 88 98 C 80 82 84 72 92 74 C 95 75 97 72 100 75 C 103 78 102 88 96 98 Z"
          fill="#5c3419"
          {...ST}
        />
        <path
          d="M 102 98 C 98 80 104 72 111 75 C 114 76 117 74 119 78 C 121 83 116 92 110 99 Z"
          fill="#5c3419"
          {...ST}
        />

        {/* Warm cocoa-brown furry torso */}
        <ellipse cx="154" cy="108" rx="64" ry="26" fill="#8b542f" {...ST} />
        <ellipse cx="156" cy="102" rx="48" ry="17" fill="#a66a40" />

        {/* Round fluffy tan-cream otter head on right */}
        <circle cx="224" cy="96" r="26" fill="#d6b087" {...ST} />
        {/* Small rounded side ears */}
        <circle cx="212" cy="72" r="5.5" fill="#8b542f" {...ST_THIN} />
        <circle cx="242" cy="78" r="5.5" fill="#8b542f" {...ST_THIN} />

        {/* Bright eyes, diamond nose, puffy cream whisker pads + whiskers */}
        <circle cx="216" cy="88" r="3" fill="#1e2f47" />
        <circle cx="215" cy="87" r="1" fill="#ffffff" />
        <circle cx="235" cy="92" r="3" fill="#1e2f47" />
        <circle cx="234" cy="91" r="1" fill="#ffffff" />

        <ellipse cx="217" cy="101" rx="8" ry="6" fill="#fef3c7" {...ST_THIN} />
        <ellipse cx="229" cy="103" rx="8" ry="6" fill="#fef3c7" {...ST_THIN} />
        <polygon points="224,93 219,98 224,102 229,98" fill="#1e2f47" />

        {/* Whiskers */}
        <path
          d="M 210 100 L 196 96 M 210 103 L 195 104 M 235 103 L 249 101 M 235 106 L 248 109"
          stroke="#ffffff"
          strokeWidth="1.7"
          strokeLinecap="round"
        />

        {/* Pink scallop shell resting on tummy + two cute front paws holding it */}
        <path
          d="M 164 105 L 150 86 A 18 18 0 0 1 178 86 Z"
          fill="#fb7185"
          {...ST_THIN}
        />
        <line x1="164" y1="104" x2="157" y2="85" stroke="#be123c" strokeWidth="1.3" />
        <line x1="164" y1="104" x2="164" y2="83" stroke="#be123c" strokeWidth="1.3" />
        <line x1="164" y1="104" x2="171" y2="85" stroke="#be123c" strokeWidth="1.3" />

        {/* Front paws hugging the shell */}
        <ellipse cx="152" cy="101" rx="10" ry="6" transform="rotate(20 152 101)" fill="#6b3d1e" {...ST_THIN} />
        <ellipse cx="177" cy="101" rx="10" ry="6" transform="rotate(-20 177 101)" fill="#6b3d1e" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'porpoise': (uid) => (
    <VocabSvgCanvas bg="#cbd5e1">
      <defs>
        <linearGradient id={`${uid}-prp-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id={`${uid}-prp-coat`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="52%" stopColor="#64748b" />
          <stop offset="82%" stopColor="#f8fafc" />
        </linearGradient>
      </defs>

      <rect width="304" height="192" fill={`url(#${uid}-prp-sea)`} />
      <path d="M 0 32 Q 52 24 104 32 T 208 32 T 304 32" stroke="#7dd3fc" strokeWidth="2.2" opacity="0.55" className="vv-anim-wave" />

      {/* Distant companion harbor porpoise silhouette */}
      <path
        d="M 52 150 L 42 143 L 46 151 L 42 158 L 52 152 C 68 145 86 144 98 144 L 104 137 L 111 144 C 126 145 138 149 140 154 C 138 159 124 162 104 161 C 84 160 66 156 52 152 Z"
        fill="#38bdf8"
        opacity="0.22"
      />

      {/* Stout, blunt-snouted Harbor Porpoise (NO protruding beak + low wide triangular dorsal fin!) */}
      <g className="vv-box vv-anim-float">
        {/* Low wide-based shark-like triangular dorsal fin */}
        <polygon points="134,68 150,45 170,69" fill="#1e293b" {...ST} />

        {/* Compact fusiform body with completely smooth blunt rounded snout */}
        <path
          d="M 56 96 L 34 78 C 38 89 44 95 50 97 C 44 100 38 107 34 118 L 56 101 C 84 86 116 67 156 67 C 202 67 248 79 252 98 C 254 108 238 122 198 124 C 148 127 96 114 56 101 Z"
          fill={`url(#${uid}-prp-coat)`}
          {...ST}
        />

        {/* Speckled grey transition dots along mid-flank */}
        <circle cx="136" cy="96" r="1.6" fill="#475569" opacity="0.65" />
        <circle cx="148" cy="99" r="1.5" fill="#475569" opacity="0.6" />
        <circle cx="160" cy="95" r="1.7" fill="#475569" opacity="0.65" />
        <circle cx="174" cy="100" r="1.5" fill="#475569" opacity="0.55" />
        <circle cx="188" cy="97" r="1.6" fill="#475569" opacity="0.6" />

        {/* Characteristic dark chin-to-flipper stripe + blunt round mouth + eye */}
        <path d="M 248 105 C 232 108 210 110 192 113" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
        <path d="M 252 101 C 242 103 233 102 226 99" {...ST_THIN} />
        <circle cx="226" cy="91" r="3" fill="#0f172a" />
        <circle cx="225" cy="90" r="1.1" fill="#ffffff" />

        {/* Small compact dark pectoral flipper */}
        <path
          d="M 192 110 C 188 124 178 134 168 134 C 168 124 174 114 180 108 Z"
          fill="#334155"
          {...ST}
        />
        <path d="M 94 80 C 132 71 178 71 218 80" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'sea lion': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Bright coastal surf + sunlit granite rocks */}
      <rect x="0" y="136" width="304" height="56" fill="#0284c7" />
      <path
        d="M 0 138 Q 38 130 76 138 T 152 138 T 228 138 T 304 138"
        stroke="#ffffff"
        strokeWidth="3.2"
        strokeLinecap="round"
        className="vv-anim-wave"
      />

      {/* Coastal boulder outcrop */}
      <path
        d="M 38 176 L 52 134 Q 84 120 128 128 L 216 134 Q 242 142 252 176 Z"
        fill="#94a3b8"
        {...ST}
      />
      <path d="M 58 140 Q 92 128 134 134 L 208 140" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />

      {/* Proud Golden-Brown Sea Lion propped tall on rotatable front flippers with external ear flap */}
      <g>
        {/* Back rotatable front flipper */}
        <path
          d="M 118 118 C 102 128 84 136 74 136 C 84 142 106 140 124 132 Z"
          fill="#78350f"
          {...ST}
        />

        {/* Hind flippers turned forward under rump (eared-seal hallmark!) */}
        <path
          d="M 188 126 C 208 124 226 130 232 138 C 216 142 196 140 182 134 Z"
          fill="#78350f"
          {...ST}
        />

        {/* Sleek upright long neck, proud chest, and sloped lower body */}
        <path
          d="M 102 40 C 110 34 124 34 134 40 C 144 48 148 64 154 84 C 162 104 182 114 202 124 C 206 132 194 138 174 138 C 148 138 124 134 116 120 C 110 104 112 82 114 64 C 102 60 94 52 96 44 C 97 41 99 40 102 40 Z"
          fill="#9a5220"
          {...ST}
        />

        {/* Warm golden chest highlight */}
        <path
          d="M 116 64 C 114 84 114 106 122 122 C 130 128 138 126 138 114 C 136 96 130 76 124 62 Z"
          fill="#c27238"
        />

        {/* Large foreground weight-bearing front flipper */}
        <path
          d="M 134 114 C 134 130 122 144 102 148 C 122 152 146 146 152 130 C 154 122 148 114 134 114 Z"
          fill="#78350f"
          {...ST}
        />

        {/* Upturned muzzle, shiny nose, eye, whiskers, and VISIBLE EXTERNAL EAR FLAP */}
        <ellipse cx="99" cy="43" rx="4.2" ry="3" fill="#1e2f47" />
        <path d="M 97 49 C 103 52 110 52 115 49" {...ST_THIN} />
        <circle cx="118" cy="44" r="2.8" fill="#1e2f47" />
        <circle cx="117.2" cy="43.2" r="1" fill="#ffffff" />

        {/* External ear pinna (key visual distinction from true seals!) */}
        <path
          d="M 132 45 C 138 43 142 48 138 54 C 134 55 131 51 132 45 Z"
          fill="#78350f"
          {...ST_THIN}
        />

        {/* Stiff coastal whiskers */}
        <path
          d="M 102 48 L 86 52 M 104 50 L 89 58 M 107 51 L 96 61"
          stroke="#fef3c7"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'seal': () => (
    <VocabSvgCanvas bg="#eff6ff">
      {/* Cold cobalt Arctic/coastal water + floating snow-white ice floe */}
      <rect x="0" y="118" width="304" height="74" fill="#1d4ed8" />
      <path d="M 18 166 Q 74 160 130 166 M 186 172 Q 236 166 284 172" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave" />

      {/* Thick floating ice floe */}
      <path
        d="M 28 136 L 54 122 L 248 122 L 278 136 L 266 150 L 42 150 Z"
        fill="#bae6fd"
        {...ST}
      />
      <polygon points="32,135 56,122 246,122 274,135 256,141 48,141" fill="#ffffff" />

      {/* Plump Spotted Harbor Seal lounging flat on belly (round earless head + stubby front flipper) */}
      <g>
        <GroundShadow cx={154} cy={133} rx={78} ry={6} opacity={0.14} />

        {/* Stretched hind flippers raised slightly in classic seal banana pose */}
        <path
          d="M 218 106 C 236 96 250 92 256 98 C 254 104 244 109 236 112 C 246 113 254 118 252 124 C 244 128 228 124 214 118 Z"
          fill="#94a3b8"
          {...ST}
        />

        {/* Chubby neckless torpedo body + round puppy-like earless head */}
        <path
          d="M 70 96 C 68 78 82 66 98 68 C 110 69 118 76 128 80 C 160 80 194 88 222 106 C 226 116 216 128 188 131 C 148 135 104 134 82 122 C 72 116 70 106 70 96 Z"
          fill="#cbd5e1"
          {...ST}
        />

        {/* Pale cream-silver belly */}
        <path
          d="M 80 116 C 108 126 156 128 206 122 C 194 130 146 134 90 126 Z"
          fill="#f8fafc"
        />

        {/* Harbor seal slate spots */}
        <circle cx="136" cy="94" r="3" fill="#64748b" />
        <circle cx="152" cy="90" r="3.8" fill="#64748b" />
        <circle cx="168" cy="98" r="3.2" fill="#64748b" />
        <circle cx="186" cy="96" r="2.8" fill="#64748b" />
        <circle cx="158" cy="106" r="2.6" fill="#64748b" />
        <circle cx="198" cy="108" r="3" fill="#64748b" />
        <circle cx="122" cy="98" r="2.4" fill="#64748b" />

        {/* Big glossy puppy eyes + cute nose + whiskers (NO external ear flaps!) */}
        <circle cx="84" cy="86" r="4" fill="#1e2f47" />
        <circle cx="82.8" cy="84.6" r="1.4" fill="#ffffff" />
        <circle cx="101" cy="86" r="3.6" fill="#1e2f47" />
        <circle cx="99.8" cy="84.6" r="1.3" fill="#ffffff" />

        <ellipse cx="90" cy="95" rx="4.2" ry="3" fill="#1e2f47" />
        <path d="M 90 98 C 87 102 83 102 80 100 M 90 98 C 93 102 97 102 100 100" {...ST_THIN} />
        <path d="M 78 97 L 62 95 M 78 100 L 63 102 M 102 97 L 116 95 M 102 100 L 117 102" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" />

        {/* Short stubby clawed front flipper tucked against round side */}
        <path
          d="M 114 114 C 122 124 118 134 106 135 C 98 135 98 124 106 115 Z"
          fill="#94a3b8"
          {...ST}
        />
        <path d="M 103 134 L 100 137 M 108 135 L 106 138 M 113 134 L 112 137" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'sperm whale': (uid) => (
    <VocabSvgCanvas bg="#0f172a">
      <defs>
        <linearGradient id={`${uid}-sw-deep`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="55%" stopColor="#172554" />
          <stop offset="100%" stopColor="#090d16" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sw-deep)`} />

      {/* Deep-sea bioluminescent specks */}
      <circle cx="58" cy="38" r="2" fill="#38bdf8" opacity="0.65" className="vv-anim-twinkle" />
      <circle cx="142" cy="158" r="2.2" fill="#67e8f9" opacity="0.55" className="vv-anim-twinkle-2" />
      <circle cx="268" cy="152" r="1.8" fill="#38bdf8" opacity="0.6" />

      {/* Giant Block-Headed Sperm Whale with narrow toothed lower jaw */}
      <g className="vv-box vv-anim-float">
        {/* Forward-angled blowhole mist puff at top-right corner of blocky snout */}
        <g className="vv-anim-steam">
          <path d="M 272 54 C 278 42 286 34 294 30" stroke="#7dd3fc" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
          <path d="M 268 54 C 272 40 278 30 284 24" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
        </g>

        {/* Narrow rod-like underslung lower jaw + row of white conical teeth */}
        <path
          d="M 192 108 L 264 116 C 268 117 268 122 262 122 L 186 116 Z"
          fill="#cbd5e1"
          {...ST}
        />
        {[208, 217, 226, 235, 244, 253].map((tx) => (
          <polygon key={tx} points={`${tx},112 ${tx + 2.5},106 ${tx + 5},112`} fill="#ffffff" />
        ))}

        {/* Massive square rectangular spermaceti head (1/3 of body!) + wrinkled slate body + rear knuckles + broad tail flukes */}
        <path
          d="M 48 92 L 22 68 C 24 82 30 90 36 94 C 30 98 24 106 22 120 L 48 98 C 68 94 86 78 108 68 L 116 62 L 126 67 C 154 64 182 54 222 52 L 270 54 C 278 55 280 62 280 78 L 278 98 C 277 104 270 106 258 106 L 196 104 C 188 108 184 114 176 116 C 142 120 98 110 48 98 Z"
          fill="#475569"
          {...ST}
        />

        {/* Characteristic prune-like longitudinal skin creases + spermaceti head contour */}
        <path d="M 194 64 L 272 64" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 128 80 L 184 78 M 118 90 L 178 90 M 132 100 L 176 100" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" />
        {/* Dorsal ridge knuckles toward tail */}
        <path d="M 82 78 Q 87 73 92 76 Q 97 70 103 73" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" fill="none" />

        {/* Small low-set eye + compact rounded paddle flipper */}
        <circle cx="198" cy="92" r="2.8" fill="#0f172a" />
        <circle cx="197.3" cy="91.3" r="1" fill="#ffffff" />
        <path
          d="M 168 106 C 162 120 150 128 140 125 C 142 116 150 108 158 104 Z"
          fill="#334155"
          {...ST}
        />
      </g>
    </VocabSvgCanvas>
  ),

  'walrus': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Crisp Arctic sky, icy sea, and snow-white ice shelf */}
      <polygon points="212,126 248,68 286,126" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.8" />
      <polygon points="248,68 264,126 286,126" fill="#bfdbfe" />
      <rect x="0" y="126" width="304" height="66" fill="#0369a1" />

      <path
        d="M 18 142 L 48 126 L 236 126 L 266 144 L 248 164 L 30 164 Z"
        fill="#bae6fd"
        {...ST}
      />
      <polygon points="24,141 50,126 234,126 260,142 242,152 38,152" fill="#ffffff" />

      {/* Massive Russet-Brown Walrus with bushy mustache pad & two long gleaming ivory tusks */}
      <g>
        <GroundShadow cx={142} cy={144} rx={78} ry={8} opacity={0.16} />

        {/* Broad rear body + wrinkled neck folds */}
        <path
          d="M 98 62 C 98 44 114 36 132 38 C 148 40 158 50 164 68 C 188 78 214 96 224 122 C 228 134 218 144 196 144 L 94 144 C 82 144 76 134 82 118 C 88 102 98 84 98 62 Z"
          fill="#8c4a27"
          {...ST}
        />

        {/* Heavy wrinkled walrus neck creases */}
        <path d="M 138 66 C 150 72 158 84 160 96" stroke="#5c2d14" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M 148 78 C 162 84 170 96 172 110" stroke="#5c2d14" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M 164 92 C 178 98 186 110 188 124" stroke="#5c2d14" strokeWidth="2" strokeLinecap="round" fill="none" />

        {/* Broad flat flippers resting on the ice */}
        <path
          d="M 86 128 C 68 134 56 142 58 148 C 68 152 88 148 102 140 Z"
          fill="#6e371b"
          {...ST}
        />
        <path
          d="M 142 128 C 138 142 124 152 108 150 C 104 144 114 134 128 126 Z"
          fill="#6e371b"
          {...ST}
        />

        {/* Two LONG gleaming curved ivory tusks pointing straight down! */}
        <path
          d="M 101 76 L 96 124 C 96 128 101 128 103 123 L 111 78 Z"
          fill="#fefce8"
          {...ST}
        />
        <path
          d="M 124 78 L 124 126 C 125 130 130 130 131 125 L 134 76 Z"
          fill="#fefce8"
          {...ST}
        />

        {/* Thick, puffy tan-cream mystacial whisker pad (mustache!) */}
        <ellipse cx="105" cy="70" rx="13" ry="10" fill="#e7cba9" {...ST} />
        <ellipse cx="125" cy="70" rx="13" ry="10" fill="#e7cba9" {...ST} />
        <ellipse cx="115" cy="62" rx="5" ry="3.2" fill="#451a03" />

        {/* Bristly mustache texture + whiskers */}
        <circle cx="100" cy="69" r="1.3" fill="#9a5220" />
        <circle cx="106" cy="73" r="1.3" fill="#9a5220" />
        <circle cx="123" cy="73" r="1.3" fill="#9a5220" />
        <circle cx="129" cy="69" r="1.3" fill="#9a5220" />
        <path
          d="M 94 74 L 84 82 M 98 77 L 90 86 M 131 77 L 139 86 M 135 74 L 145 82"
          stroke="#fef3c7"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Small high-set walrus eyes */}
        <circle cx="104" cy="52" r="3" fill="#1e2f47" />
        <circle cx="103.2" cy="51.2" r="1" fill="#ffffff" />
        <circle cx="127" cy="52" r="3" fill="#1e2f47" />
        <circle cx="126.2" cy="51.2" r="1" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'whale': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-wh-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>

      {/* Archetypal Great Whale surfacing with twin fountain spout & raised tail flukes */}
      <g className="vv-box vv-anim-float">
        {/* Twin V-fountain blowhole water spout */}
        <g className="vv-anim-steam">
          <path
            d="M 112 58 C 110 36 96 22 78 24 C 70 25 66 31 70 36"
            stroke="#0284c7"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 116 58 C 118 36 132 22 150 24 C 158 25 162 31 158 36"
            stroke="#0284c7"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M 114 58 L 114 20" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="64" cy="42" r="3" fill="#38bdf8" />
          <circle cx="164" cy="42" r="3" fill="#38bdf8" />
          <circle cx="114" cy="14" r="3.2" fill="#38bdf8" />
        </g>

        {/* Classic round-arched royal-blue whale + raised symmetric tail flukes */}
        <path
          d="M 52 114 C 50 80 78 56 118 56 C 156 56 180 78 202 96 C 218 108 232 98 238 74 L 214 56 C 226 52 238 56 244 64 C 250 56 262 52 274 56 L 250 74 C 250 108 230 134 196 140 C 150 148 90 148 62 132 C 54 127 52 121 52 114 Z"
          fill="#1d4ed8"
          {...ST}
        />

        {/* Pale sky-blue grooved belly */}
        <path
          d="M 53 116 C 76 118 102 112 126 118 C 152 124 180 126 208 120 C 188 142 134 148 76 138 C 60 134 54 126 53 116 Z"
          fill="#bae6fd"
          {...ST_THIN}
        />
        <path d="M 64 125 C 96 130 136 132 176 129" stroke="#3b82f6" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M 76 133 C 106 138 140 139 168 136" stroke="#3b82f6" strokeWidth="1.6" strokeLinecap="round" />

        {/* Friendly whale eye, smile, and highlight */}
        <path d="M 53 116 C 72 118 90 113 104 116" {...ST} />
        <circle cx="88" cy="100" r="3.4" fill="#ffffff" />
        <circle cx="88.6" cy="100" r="1.8" fill="#0f172a" />
        <path d="M 78 72 C 104 61 138 62 166 76" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* Translucent cross-section ocean waves lapping across y=114 */}
      <path
        d="M 0 116 Q 38 108 76 116 T 152 116 T 228 116 T 304 116 L 304 192 L 0 192 Z"
        fill={`url(#${uid}-wh-sea)`}
        opacity="0.62"
      />
      <path
        d="M 0 116 Q 38 108 76 116 T 152 116 T 228 116 T 304 116"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        className="vv-anim-wave"
      />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Fish and other swimming animals (11 terms)
     ======================================================================== */
  'eel': (uid) => (
    <VocabSvgCanvas bg="#0f2942">
      <defs>
        <linearGradient id={`${uid}-eel-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e7490" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-eel-bg)`} />

      {/* Sandy seafloor + rocky reef cave on left */}
      <path d="M 0 158 Q 92 148 188 158 T 304 154 L 304 192 L 0 192 Z" fill="#fde68a" opacity="0.88" />
      <path d="M 0 88 Q 48 92 64 126 Q 74 150 68 176 L 0 176 Z" fill="#334155" {...ST} />
      <path d="M 0 114 Q 34 116 44 142 L 42 172 L 0 172 Z" fill="#0f172a" />

      {/* Swaying seaweed */}
      <path d="M 266 164 Q 254 134 268 108 Q 280 132 272 164 Z" fill="#10b981" {...ST_THIN} />
      <path d="M 280 166 Q 290 142 282 122 Q 296 140 286 166 Z" fill="#059669" {...ST_THIN} />

      {/* Long Sinuous S-Curved Eel with continuous dorsal-to-tail ribbon fin */}
      <g className="vv-box vv-anim-float">
        {/* Continuous translucent aqua dorsal/caudal ribbon fin */}
        <path
          d="M 28 146 C 54 148 76 114 96 80 C 116 46 146 46 166 78 C 186 110 208 108 226 76 C 236 58 248 52 260 56 L 252 68 C 238 66 226 84 210 108 C 188 138 158 122 142 92 C 126 64 108 66 90 98 C 72 132 50 158 24 154 Z"
          fill="#5eead4"
          opacity="0.78"
          {...ST_THIN}
        />

        {/* Sinuous ribbon-like emerald-teal eel body */}
        <path
          d="M 24 154 C 52 154 74 118 94 84 C 114 50 144 50 164 82 C 184 114 206 112 226 78 C 238 58 254 54 270 62 C 274 65 272 70 262 72 L 248 73 L 266 78 C 268 82 262 86 250 85 C 236 84 226 98 214 116 C 190 150 156 134 138 100 C 122 72 108 74 90 106 C 70 140 48 164 24 158 Z"
          fill="#0d9488"
          {...ST}
        />

        {/* Pale mint belly sheen + yellow-green moray eye + round gill pore */}
        <path
          d="M 96 98 C 112 72 126 70 142 98 C 158 128 188 142 212 110"
          stroke="#99f6e4"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
        <circle cx="250" cy="65" r="3.2" fill="#fde047" stroke="#1e2f47" strokeWidth="1.4" />
        <circle cx="250.5" cy="65" r="1.4" fill="#0f172a" />
        <circle cx="232" cy="76" r="2.2" fill="#0f2942" />
      </g>
    </VocabSvgCanvas>
  ),

  'fish': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-fsh-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ea580c" />
          <stop offset="52%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
      </defs>

      {/* Soft aqua rings & rising crystal bubbles */}
      <circle cx="152" cy="96" r="74" fill="#bae6fd" opacity="0.45" />
      <circle cx="246" cy="76" r="5" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.8" className="vv-anim-steam" />
      <circle cx="258" cy="58" r="3.5" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.6" className="vv-anim-steam-2" />
      <circle cx="240" cy="46" r="2.5" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.4" className="vv-anim-steam" />

      {/* Crisp Archetypal Coral-Gold Fish */}
      <g className="vv-box vv-anim-float">
        {/* Dorsal, pelvic, and anal fins */}
        <path
          d="M 112 64 C 122 36 156 32 178 56 Z"
          fill="#fb923c"
          {...ST}
        />
        <line x1="130" y1="58" x2="128" y2="43" {...ST_THIN} />
        <line x1="146" y1="56" x2="148" y2="39" {...ST_THIN} />
        <line x1="162" y1="56" x2="166" y2="45" {...ST_THIN} />

        <path d="M 134 128 L 120 150 L 154 132 Z" fill="#fb923c" {...ST} />
        <path d="M 98 120 L 86 138 L 114 126 Z" fill="#f97316" {...ST} />

        {/* Deeply forked caudal tail fin */}
        <path
          d="M 82 96 L 40 62 C 46 80 50 90 56 96 C 50 102 46 112 40 130 L 82 96 Z"
          fill="#fb923c"
          {...ST}
        />
        <line x1="74" y1="92" x2="50" y2="74" {...ST_THIN} />
        <line x1="74" y1="100" x2="50" y2="118" {...ST_THIN} />

        {/* Plump symmetrical almond-fusiform body */}
        <path
          d="M 78 96 C 98 52 178 46 226 92 C 230 95 230 98 226 101 C 178 146 98 140 78 96 Z"
          fill={`url(#${uid}-fsh-body)`}
          {...ST}
        />

        {/* Overlapping crescent fish scales in mid-body */}
        {[
          [116, 86], [116, 104],
          [132, 78], [132, 96], [132, 114],
          [148, 86], [148, 104],
          [164, 95],
        ].map(([sx, sy], idx) => (
          <path
            key={idx}
            d={`M ${sx} ${sy - 8} A 8 8 0 0 0 ${sx} ${sy + 8}`}
            stroke="#c2410c"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
        ))}

        {/* Curved gill operculum, pectoral fin, clear eye, and cheerful mouth */}
        <path d="M 186 68 C 176 86 176 106 186 124" {...ST} fill="none" />
        <path
          d="M 176 102 C 160 106 150 118 156 126 C 166 126 176 116 180 106 Z"
          fill="#fde047"
          {...ST}
        />
        <circle cx="202" cy="86" r="6.5" fill="#ffffff" {...ST_THIN} />
        <circle cx="204" cy="86" r="3.4" fill="#1e2f47" />
        <circle cx="202.8" cy="84.8" r="1.2" fill="#ffffff" />
        <path d="M 227 97 C 219 99 213 98 209 95" {...ST_THIN} />
        <path d="M 108 72 C 138 58 172 58 196 70" stroke="#fef08a" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
      </g>
    </VocabSvgCanvas>
  ),

  'ray': (uid) => (
    <VocabSvgCanvas bg="#bae6fd">
      <defs>
        <linearGradient id={`${uid}-ray-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-ray-sea)`} />

      {/* Underwater sunbeams + sandy ripples */}
      <polygon points="36,0 82,0 138,192 84,192" fill="#ffffff" opacity="0.16" />
      <polygon points="148,0 186,0 246,192 198,192" fill="#ffffff" opacity="0.13" />
      <path d="M 0 168 Q 76 158 152 168 T 304 166 L 304 192 L 0 192 Z" fill="#fde68a" opacity="0.82" />

      {/* Wide Diamond-Winged Spotted Eagle / Stingray gliding gracefully */}
      <g className="vv-box vv-anim-float">
        {/* Long slender whip-like tail + pelvic lobes */}
        <path
          d="M 108 104 C 78 118 52 132 24 140"
          stroke="#1e2f47"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
        <ellipse cx="106" cy="98" rx="10" ry="5" transform="rotate(-22 106 98)" fill="#0369a1" {...ST_THIN} />
        <ellipse cx="114" cy="110" rx="10" ry="5" transform="rotate(-22 114 110)" fill="#0369a1" {...ST_THIN} />

        {/* Broad sweeping delta pectoral wings + projecting rounded snout */}
        <path
          d="M 248 72 C 254 69 256 76 250 82 C 234 94 214 114 182 148 C 176 154 170 152 168 144 C 160 124 140 112 112 106 C 122 86 116 62 104 34 C 102 27 108 24 116 29 C 154 54 188 64 222 66 C 234 66 242 68 248 72 Z"
          fill="#0369a1"
          {...ST}
        />

        {/* Pale underside curl visible at lower wing margin */}
        <path
          d="M 248 80 C 230 96 208 118 176 150 C 172 152 169 149 168 143 C 194 116 218 94 242 78 Z"
          fill="#e0f2fe"
          {...ST_THIN}
        />

        {/* Spotted eagle-ray aqua rings & dots across dorsal wings */}
        {[
          [134, 56], [152, 68], [136, 78], [168, 82],
          [150, 96], [184, 96], [168, 114], [178, 128],
          [198, 82], [126, 92],
        ].map(([rx, ry], idx) => (
          <circle key={idx} cx={rx} cy={ry} r="3.4" fill="#7dd3fc" opacity="0.85" />
        ))}

        {/* Eyes & spiracles on head */}
        <circle cx="222" cy="70" r="2.8" fill="#1e2f47" />
        <circle cx="221.3" cy="69.3" r="1" fill="#ffffff" />
        <circle cx="230" cy="82" r="2.8" fill="#1e2f47" />
        <circle cx="229.3" cy="81.3" r="1" fill="#ffffff" />
        <path d="M 122 42 C 156 62 188 70 214 70" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      </g>
    </VocabSvgCanvas>
  ),

  'salmon': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-slm-flank`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="38%" stopColor="#fb7185" />
          <stop offset="75%" stopColor="#fda4af" />
          <stop offset="100%" stopColor="#f8fafc" />
        </linearGradient>
      </defs>

      {/* Mountain river waterfall drop + boulders + white foam */}
      <rect x="0" y="92" width="142" height="100" fill="#0284c7" />
      <path d="M 118 92 C 148 92 158 134 176 154 L 304 154 L 304 192 L 0 192 L 0 140 Z" fill="#0ea5e9" />
      {/* Vertical waterfall cascade */}
      <path
        d="M 86 92 C 118 92 126 128 138 162 L 62 162 C 58 128 62 96 86 92 Z"
        fill="#7dd3fc"
      />
      <path d="M 78 98 C 88 118 92 138 98 158 M 102 98 C 112 118 118 138 122 156" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />

      {/* River boulders */}
      <ellipse cx="42" cy="96" rx="28" ry="14" fill="#64748b" {...ST} />
      <ellipse cx="144" cy="98" rx="24" ry="13" fill="#475569" {...ST} />
      <ellipse cx="254" cy="158" rx="34" ry="16" fill="#64748b" {...ST} />

      {/* Frothy white waterfall foam */}
      <g className="vv-anim-rays">
        <circle cx="114" cy="162" r="14" fill="#ffffff" />
        <circle cx="138" cy="164" r="16" fill="#ffffff" />
        <circle cx="164" cy="162" r="13" fill="#ffffff" />
        <circle cx="92" cy="164" r="12" fill="#e0f2fe" />
        <circle cx="188" cy="164" r="11" fill="#e0f2fe" />
      </g>

      {/* Salmon leaping powerfully UPSTREAM over the waterfall */}
      <g className="vv-box vv-anim-bounce">
        {/* Spray droplets trailing from tail */}
        <circle cx="236" cy="116" r="3" fill="#38bdf8" />
        <circle cx="246" cy="130" r="2.5" fill="#0ea5e9" />
        <circle cx="224" cy="138" r="3.2" fill="#ffffff" />

        {/* Dorsal fin, signature salmonid ADIPOSE fin, pelvic & anal fins */}
        <path d="M 144 48 L 164 30 L 176 54 Z" fill="#475569" {...ST_THIN} />
        <path d="M 192 64 C 198 54 206 56 204 68 Z" fill="#475569" {...ST_THIN} />
        <path d="M 148 92 L 140 112 L 164 98 Z" fill="#fda4af" {...ST_THIN} />
        <path d="M 182 98 L 180 116 L 198 104 Z" fill="#fda4af" {...ST_THIN} />

        {/* Forked tail fin */}
        <path
          d="M 212 86 L 244 72 L 232 94 L 240 118 L 208 98 Z"
          fill="#475569"
          {...ST}
        />

        {/* Arched leaping salmon body facing upper-left with slightly hooked jaw */}
        <path
          d="M 74 52 C 94 38 134 38 172 52 C 196 61 212 74 218 88 L 210 100 C 190 92 164 88 132 88 C 106 88 86 80 74 68 C 70 64 74 61 82 62 L 94 62 L 76 57 C 71 55 71 53 74 52 Z"
          fill={`url(#${uid}-slm-flank)`}
          {...ST}
        />

        {/* Silver gill cover, spots on upper back, and determined eye */}
        <path d="M 108 46 C 114 58 112 72 104 82" {...ST_THIN} fill="none" />
        <path d="M 112 72 C 126 78 128 88 118 92 C 110 90 106 82 108 74 Z" fill="#fda4af" {...ST_THIN} />
        <circle cx="92" cy="52" r="3" fill="#ffffff" {...ST_THIN} />
        <circle cx="91.5" cy="52" r="1.6" fill="#0f172a" />
        {[124, 138, 152, 166, 180].map((dx, i) => (
          <circle key={dx} cx={dx} cy={49 + i * 2.5} r="1.5" fill="#1e2f47" />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'school of fish': (uid) => (
    <VocabSvgCanvas bg="#0369a1">
      <defs>
        <linearGradient id={`${uid}-sch-sea`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sch-sea)`} />

      {/* Sweeping ocean current streamlines */}
      <path
        d="M 16 148 C 88 148 128 62 214 52 C 248 48 272 52 290 58"
        stroke="#7dd3fc"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.28"
      />
      <path
        d="M 24 166 C 104 164 148 84 232 74 C 258 71 278 74 292 78"
        stroke="#7dd3fc"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.22"
      />

      {/* Synchronized School of 15 Silver-Cyan Fish swimming in cohesive S-curve */}
      <g className="vv-box vv-anim-wave">
        {[
          [42, 136, -12, 1, '#bae6fd'],
          [72, 122, -22, 1.05, '#e0f2fe'],
          [66, 150, -16, 0.92, '#7dd3fc'],
          [104, 102, -26, 1.08, '#f0f9ff'],
          [102, 132, -24, 0.96, '#bae6fd'],
          [138, 82, -22, 1.1, '#ffffff'],
          [138, 112, -22, 1, '#bae6fd'],
          [174, 68, -14, 1.06, '#e0f2fe'],
        ].map(([cx, cy, rot, sc, fill], idx) => (
          <g key={idx} transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${sc})`}>
            <path
              d="M -14 0 L -22 -7 L -19 0 L -22 7 L -14 0 C -8 -8 8 -9 18 0 C 8 9 -8 8 -14 0 Z"
              fill={fill}
              stroke="#0f172a"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M -2 -6 L 3 -11 L 6 -5 Z" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.2" />
            <circle cx="11" cy="-1.5" r="1.7" fill="#0f172a" />
          </g>
        ))}
      </g>

      <g className="vv-box vv-anim-wave-delay">
        {[
          [172, 96, -15, 0.98, '#7dd3fc'],
          [166, 124, -18, 0.9, '#bae6fd'],
          [208, 56, -6, 1.05, '#ffffff'],
          [208, 82, -8, 1.02, '#bae6fd'],
          [204, 108, -10, 0.92, '#7dd3fc'],
          [244, 52, 2, 1.08, '#f0f9ff'],
          [246, 76, 0, 0.98, '#bae6fd'],
          [274, 64, 4, 0.94, '#e0f2fe'],
        ].map(([cx, cy, rot, sc, fill], idx) => (
          <g key={idx} transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${sc})`}>
            <path
              d="M -14 0 L -22 -7 L -19 0 L -22 7 L -14 0 C -8 -8 8 -9 18 0 C 8 9 -8 8 -14 0 Z"
              fill={fill}
              stroke="#0f172a"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M -2 -6 L 3 -11 L 6 -5 Z" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.2" />
            <circle cx="11" cy="-1.5" r="1.7" fill="#0f172a" />
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'seahorse': (uid) => (
    <VocabSvgCanvas bg="#ccfbf1">
      <defs>
        <linearGradient id={`${uid}-sh-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>

      {/* Swaying seagrass blades */}
      <path d="M 68 192 C 56 148 76 112 64 68 C 78 104 72 146 82 192 Z" fill="#10b981" opacity="0.7" />
      <path d="M 90 192 C 82 158 98 128 92 96 C 104 124 98 158 104 192 Z" fill="#059669" opacity="0.6" />
      <path d="M 234 192 C 246 150 226 114 240 74 C 224 108 232 148 220 192 Z" fill="#10b981" opacity="0.65" />

      {/* Upright Golden Seahorse with tubular snout, crown, dorsal fan fin, and spiral tail */}
      <g className="vv-box vv-anim-float">
        {/* Translucent fan-shaped dorsal fin on lower spine */}
        <path
          d="M 128 84 L 104 76 C 100 88 100 100 106 110 L 128 102 Z"
          fill="#fef08a"
          opacity="0.9"
          {...ST_THIN}
        />
        <line x1="126" y1="88" x2="105" y2="84" stroke="#d97706" strokeWidth="1.3" />
        <line x1="126" y1="93" x2="103" y2="93" stroke="#d97706" strokeWidth="1.3" />
        <line x1="126" y1="98" x2="106" y2="102" stroke="#d97706" strokeWidth="1.3" />

        {/* Small ear-like pectoral fin */}
        <path d="M 134 54 L 120 48 C 118 54 120 60 128 60 Z" fill="#fef08a" {...ST_THIN} />

        {/* Sculpted armored seahorse body + coronet crown + tubular snout + spiral prehensile tail */}
        <path
          d="M 140 30 L 145 20 L 151 28 L 158 21 L 160 31 C 166 34 170 40 170 46 L 194 49 C 197 49 197 56 193 57 L 168 56 C 164 60 158 62 154 66 C 174 74 178 98 164 116 C 152 132 146 144 152 154 C 156 160 166 160 168 153 C 170 147 164 143 160 146 C 157 148 158 152 161 152 C 155 154 152 146 158 140 C 166 134 178 142 176 155 C 173 168 154 172 142 160 C 132 150 132 132 138 114 C 126 102 124 84 134 68 C 138 62 138 56 134 50 C 130 42 133 34 140 30 Z"
          fill={`url(#${uid}-sh-gold)`}
          {...ST}
        />

        {/* Horizontal bony plate rings across belly & tail */}
        <path d="M 134 74 Q 152 72 167 77" stroke="#b45309" strokeWidth="1.8" fill="none" />
        <path d="M 129 84 Q 150 82 172 88" stroke="#b45309" strokeWidth="1.8" fill="none" />
        <path d="M 129 95 Q 150 94 171 99" stroke="#b45309" strokeWidth="1.8" fill="none" />
        <path d="M 133 106 Q 150 106 166 110" stroke="#b45309" strokeWidth="1.8" fill="none" />
        <path d="M 138 120 Q 148 121 157 124" stroke="#b45309" strokeWidth="1.7" fill="none" />
        <path d="M 136 134 Q 144 136 151 138" stroke="#b45309" strokeWidth="1.7" fill="none" />

        {/* Expressive round eye */}
        <circle cx="158" cy="44" r="4.4" fill="#ffffff" {...ST_THIN} />
        <circle cx="159" cy="44" r="2.3" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'shark': (uid) => (
    <VocabSvgCanvas bg="#bae6fd">
      <defs>
        <linearGradient id={`${uid}-shk-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-shk-sea)`} />

      {/* Great White Shark with tall triangular dorsal fin, 5 gill slits, and sharp white teeth */}
      <g className="vv-box vv-anim-float">
        {/* Tall iconic triangular dorsal fin + small second dorsal & pelvic fins */}
        <path
          d="M 130 68 L 146 24 C 158 38 166 54 172 68 Z"
          fill="#64748b"
          {...ST}
        />
        <polygon points="84,78 92,68 98,79" fill="#64748b" {...ST_THIN} />
        <polygon points="94,110 86,122 104,112" fill="#e2e8f0" {...ST_THIN} />

        {/* Asymmetrical crescent shark tail (heterocercal caudal fin) + sleek fusiform body */}
        <path
          d="M 62 88 L 26 48 C 32 68 38 82 44 92 C 38 102 34 114 32 132 L 62 102 C 92 114 142 124 198 118 C 234 114 260 104 276 90 C 280 86 278 82 272 80 C 242 68 192 64 140 66 C 106 68 80 78 62 88 Z"
          fill="#64748b"
          {...ST}
        />

        {/* Stark countershaded white belly */}
        <path
          d="M 62 101 C 94 98 134 98 176 98 C 214 98 248 96 274 88 C 258 105 232 115 198 118 C 142 124 92 114 62 101 Z"
          fill="#f8fafc"
        />
        <path d="M 62 102 C 92 114 142 124 198 118 C 234 114 260 104 276 90" fill="none" {...ST} />

        {/* Dark grinning mouth with sharp white serrated teeth */}
        <path
          d="M 222 102 C 236 96 250 96 260 101 C 250 109 234 109 222 102 Z"
          fill="#991b1b"
          {...ST_THIN}
        />
        <polygon points="229,100 232,105 235,99 238,105 241,99 244,105 247,99 250,104 253,100" fill="#ffffff" />

        {/* 5 crisp vertical shark gill slits */}
        {[188, 194, 200, 206, 212].map((gx) => (
          <path key={gx} d={`M ${gx} 85 Q ${gx - 2} 94 ${gx} 103`} stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        ))}

        {/* Fierce dark shark eye + swept pectoral fin */}
        <circle cx="242" cy="83" r="3.4" fill="#0f172a" />
        <circle cx="241" cy="82" r="1" fill="#ffffff" />
        <path
          d="M 164 108 C 154 128 140 144 126 148 C 132 132 140 118 148 106 Z"
          fill="#64748b"
          {...ST}
        />
      </g>
    </VocabSvgCanvas>
  ),

  'swordfish': (uid) => (
    <VocabSvgCanvas bg="#1e3a8a">
      <defs>
        <linearGradient id={`${uid}-swf-bg`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id={`${uid}-swf-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="48%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#f8fafc" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-swf-bg)`} />

      {/* Crisp pelagic speed-stream lines */}
      <line x1="18" y1="52" x2="88" y2="52" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
      <line x1="34" y1="148" x2="118" y2="148" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
      <line x1="12" y1="124" x2="64" y2="124" stroke="#bae6fd" strokeWidth="1.8" strokeLinecap="round" opacity="0.35" />

      {/* Swift Metallic Swordfish with razor-long horizontal sword bill */}
      <g className="vv-box vv-anim-slide-right">
        {/* Tall swept crescent dorsal fin + long narrow pectoral fin */}
        <path
          d="M 148 74 C 146 46 134 30 124 26 C 150 32 168 50 176 74 Z"
          fill="#1d4ed8"
          {...ST}
        />
        <polygon points="84,82 90,74 96,83" fill="#1d4ed8" {...ST_THIN} />
        <polygon points="94,108 86,118 104,110" fill="#93c5fd" {...ST_THIN} />

        {/* High-aspect lunate crescent tail fin */}
        <path
          d="M 56 94 L 24 50 C 34 68 42 82 46 94 C 42 106 34 120 24 138 L 56 98 Z"
          fill="#1e3a8a"
          {...ST}
        />

        {/* Sleek streamlined body + EXTRA-LONG flat razor sword rostrum to x=290! */}
        <path
          d="M 52 93 C 82 80 124 70 168 72 C 188 73 202 78 214 85 L 290 87 L 290 90 L 214 93 L 228 98 C 220 103 206 104 196 102 C 166 116 116 114 52 99 Z"
          fill={`url(#${uid}-swf-body)`}
          {...ST}
        />

        {/* Gleaming silver highlight along sword bill + caudal keel + large pelagic eye */}
        <line x1="214" y1="88" x2="286" y2="88.5" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="56" y1="96" x2="74" y2="96" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 178 80 C 172 90 172 100 178 108" {...ST_THIN} fill="none" />
        <path
          d="M 168 104 C 154 122 138 138 122 144 C 134 128 146 114 156 102 Z"
          fill="#2563eb"
          {...ST}
        />
        <circle cx="196" cy="87" r="4.6" fill="#fef08a" {...ST_THIN} />
        <circle cx="196.5" cy="87" r="2.4" fill="#0f172a" />
      </g>
    </VocabSvgCanvas>
  ),

  'trout': (uid) => (
    <VocabSvgCanvas bg="#ecfdf5">
      <defs>
        <linearGradient id={`${uid}-trt-water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d1fae5" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
        <linearGradient id={`${uid}-trt-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4d7c0f" />
          <stop offset="42%" stopColor="#84cc16" />
          <stop offset="56%" stopColor="#f472b6" />
          <stop offset="72%" stopColor="#fbcfe8" />
          <stop offset="100%" stopColor="#fefce8" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-trt-water)`} />

      {/* Calm freshwater stream ripples above */}
      <path d="M 24 26 Q 76 18 128 26 T 232 26 T 284 24" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />

      {/* Smooth colorful river pebbles along stream bed */}
      <rect x="0" y="156" width="304" height="36" fill="#cbd5e1" />
      {[
        [28, 168, 22, 10, '#94a3b8'],
        [72, 164, 26, 12, '#a8a29e'],
        [120, 170, 24, 11, '#64748b'],
        [168, 165, 28, 12, '#94a3b8'],
        [218, 170, 25, 11, '#d6d3d1'],
        [268, 164, 28, 13, '#78716c'],
      ].map(([cx, cy, rx, ry, fill], idx) => (
        <ellipse key={idx} cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} {...ST_THIN} />
      ))}

      {/* Rainbow Trout with olive back, iridescent pink lateral stripe, and black pepper spots */}
      <g className="vv-box vv-anim-float">
        {/* Spotted dorsal fin, adipose fin, pelvic & anal fins */}
        <path d="M 128 66 L 138 42 L 168 48 L 166 66 Z" fill="#84cc16" {...ST} />
        <path d="M 88 74 C 90 62 98 62 102 72 Z" fill="#65a30d" {...ST_THIN} />
        <path d="M 138 118 L 126 136 L 154 120 Z" fill="#fde68a" {...ST_THIN} />
        <path d="M 96 114 L 86 130 L 112 118 Z" fill="#fbcfe8" {...ST_THIN} />

        {/* Broad lightly-indented spotted square tail fin */}
        <path
          d="M 74 88 L 42 66 L 48 94 L 42 122 L 74 100 Z"
          fill="#84cc16"
          {...ST}
        />

        {/* Streamlined trout body */}
        <path
          d="M 70 90 C 102 62 184 58 248 84 C 256 88 256 96 248 100 C 194 128 112 124 70 98 Z"
          fill={`url(#${uid}-trt-body)`}
          {...ST}
        />

        {/* Vivid rosy-magenta lateral rainbow band + rosy gill patch */}
        <path
          d="M 74 94 C 122 89 180 89 224 93"
          stroke="#ec4899"
          strokeWidth="7"
          strokeLinecap="round"
          opacity="0.72"
        />
        <circle cx="206" cy="93" r="6.5" fill="#f43f5e" opacity="0.55" />
        <path d="M 206 72 C 196 86 196 102 206 114" {...ST_THIN} fill="none" />

        {/* Dense black pepper spots across back, dorsal fin, and tail */}
        {[
          [94, 82], [108, 76], [122, 80], [136, 73], [150, 78],
          [164, 72], [178, 77], [192, 74], [114, 85], [144, 84],
          [172, 84], [144, 52], [156, 56], [54, 78], [58, 94], [54, 108],
        ].map(([px, py], idx) => (
          <circle key={idx} cx={px} cy={py} r="1.5" fill="#1e2f47" />
        ))}

        {/* Pectoral fin, eye & mouth */}
        <path d="M 196 104 C 182 112 176 122 184 126 C 194 124 200 114 202 106 Z" fill="#fde68a" {...ST_THIN} />
        <circle cx="226" cy="86" r="4.5" fill="#fef9c3" {...ST_THIN} />
        <circle cx="227" cy="86" r="2.3" fill="#1e2f47" />
        <path d="M 252 94 L 234 96" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'tuna': (uid) => (
    <VocabSvgCanvas bg="#dbeafe">
      <defs>
        <linearGradient id={`${uid}-tna-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id={`${uid}-tna-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#172554" />
          <stop offset="38%" stopColor="#1d4ed8" />
          <stop offset="62%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-tna-sea)`} />

      {/* Thick Muscular Football-Shaped Bluefin/Yellowfin Tuna with yellow sickle fins & tail finlets */}
      <g className="vv-box vv-anim-float">
        {/* Spiny first dorsal + bright yellow sickle second dorsal & anal fins */}
        <path d="M 142 56 L 154 40 L 188 54 Z" fill="#1e40af" {...ST_THIN} />
        <path d="M 110 64 C 104 42 96 32 88 30 C 110 34 124 46 130 62 Z" fill="#fbbf24" {...ST} />
        <path d="M 110 128 C 104 150 96 160 88 162 C 110 158 124 146 130 130 Z" fill="#fbbf24" {...ST} />
        <polygon points="164,132 152,146 176,134" fill="#cbd5e1" {...ST_THIN} />

        {/* Signature row of 4 golden-yellow triangular FINLETS top & bottom */}
        {[70, 80, 90, 100].map((fx, i) => (
          <g key={fx}>
            <polygon
              points={`${fx},${84 - i * 4} ${fx + 4},${76 - i * 4} ${fx + 8},${82 - i * 4}`}
              fill="#fbbf24"
              stroke="#1e2f47"
              strokeWidth="1.2"
            />
            <polygon
              points={`${fx},${108 + i * 4} ${fx + 4},${116 + i * 4} ${fx + 8},${110 + i * 4}`}
              fill="#fbbf24"
              stroke="#1e2f47"
              strokeWidth="1.2"
            />
          </g>
        ))}

        {/* Stiff taut metallic crescent tail fin */}
        <path
          d="M 60 92 L 32 52 C 42 70 48 84 50 96 C 48 108 42 122 32 140 L 60 100 Z"
          fill="#1e293b"
          {...ST}
        />

        {/* Thick muscular torpedo/football fusiform body */}
        <path
          d="M 56 92 C 88 82 118 52 172 52 C 216 52 252 72 268 93 C 271 96 271 98 268 101 C 252 122 216 140 172 140 C 118 140 88 110 56 100 Z"
          fill={`url(#${uid}-tna-body)`}
          {...ST}
        />

        {/* Golden lateral shimmer + gill plates + blade pectoral fin + eye */}
        <path d="M 74 96 C 122 92 178 90 222 94" stroke="#fbbf24" strokeWidth="2.8" strokeLinecap="round" opacity="0.8" />
        <path d="M 214 66 C 202 84 202 108 214 126" {...ST} fill="none" />
        <path d="M 198 98 C 174 102 154 112 144 120 C 166 118 186 112 200 104 Z" fill="#1e3a8a" {...ST} />
        <circle cx="238" cy="88" r="5" fill="#fef9c3" {...ST_THIN} />
        <circle cx="239" cy="88" r="2.6" fill="#0f172a" />
        <path d="M 268 98 L 246 100" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'turtle': (uid) => (
    <VocabSvgCanvas bg="#ccfbf1">
      <defs>
        <linearGradient id={`${uid}-trt-sea`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-trt-sea)`} />

      {/* Rising bubbles */}
      <circle cx="258" cy="44" r="4" fill="#ffffff" opacity="0.75" className="vv-anim-steam" />
      <circle cx="268" cy="28" r="2.6" fill="#ffffff" opacity="0.8" className="vv-anim-steam-2" />

      {/* Green Sea Turtle with geometric scute shell & long wing-like paddle flippers */}
      <g className="vv-box vv-anim-float">
        {/* Far front flipper + rear rudder flippers */}
        <path
          d="M 178 66 C 174 38 158 22 144 20 C 146 36 156 54 166 70 Z"
          fill="#15803d"
          {...ST}
        />
        <path d="M 84 106 C 64 102 52 106 50 114 C 60 118 74 118 88 114 Z" fill="#15803d" {...ST} />
        <path d="M 98 128 C 82 138 74 148 78 154 C 88 152 100 142 108 132 Z" fill="#16a34a" {...ST} />

        {/* Outstretched scaly sea-turtle head & neck */}
        <path
          d="M 196 76 C 214 62 232 54 244 58 C 252 61 254 70 246 77 C 238 84 220 88 204 92 Z"
          fill="#22c55e"
          {...ST}
        />
        <circle cx="236" cy="65" r="3.2" fill="#1e2f47" />
        <circle cx="235.2" cy="64.2" r="1.1" fill="#ffffff" />
        <path d="M 250 70 C 243 73 236 74 230 73" {...ST_THIN} />

        {/* Domed oval carapace (shell) with golden rim & hexagonal scutes */}
        <ellipse
          cx="144"
          cy="94"
          rx="62"
          ry="42"
          transform="rotate(-18 144 94)"
          fill="#fde68a"
          {...ST}
        />
        <ellipse
          cx="143"
          cy="92"
          rx="55"
          ry="35"
          transform="rotate(-18 143 92)"
          fill="#a16207"
          {...ST_THIN}
        />

        {/* Geometric hexagonal carapace scutes */}
        <polygon points="124,84 138,74 156,76 164,88 150,98 132,96" fill="#65a30d" {...ST_THIN} />
        <polygon points="98,94 112,82 124,84 132,96 116,106 102,104" fill="#ca8a04" {...ST_THIN} />
        <polygon points="156,76 172,68 186,74 184,86 164,88" fill="#ca8a04" {...ST_THIN} />
        <polygon points="122,64 144,58 164,62 156,76 138,74" fill="#15803d" {...ST_THIN} />
        <polygon points="132,96 150,98 166,110 144,120 122,116" fill="#15803d" {...ST_THIN} />

        {/* Long wing-like foreground paddle flipper with scale tiles */}
        <path
          d="M 186 98 C 196 126 194 154 180 170 C 168 158 164 132 168 104 Z"
          fill="#22c55e"
          {...ST}
        />
        <circle cx="178" cy="118" r="3.5" fill="#15803d" />
        <circle cx="182" cy="132" r="3.5" fill="#15803d" />
        <circle cx="181" cy="146" r="3" fill="#15803d" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Shellfish and other sea creatures (13 terms)
     ======================================================================== */
  'anemone': (uid) => (
    <VocabSvgCanvas bg="#1e1b4b">
      <defs>
        <linearGradient id={`${uid}-anm-stalk`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9d174d" />
          <stop offset="50%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#be185d" />
        </linearGradient>
      </defs>

      {/* Reef rock mound at base */}
      <path
        d="M 42 192 L 58 154 Q 108 138 154 142 Q 204 138 248 156 L 264 192 Z"
        fill="#334155"
        {...ST}
      />
      <path d="M 68 158 Q 152 146 236 160" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />

      {/* Waving crown of glowing-tipped Sea Anemone tentacles */}
      <g className="vv-box vv-anim-flame">
        {/* Back row violet-rose tentacles */}
        {[
          ['M 114 106 C 92 84 78 62 72 44', '#c084fc', 72, 44],
          ['M 126 102 C 110 74 104 52 102 32', '#e879f9', 102, 32],
          ['M 142 100 C 136 70 134 46 136 24', '#c084fc', 136, 24],
          ['M 162 100 C 168 70 170 46 168 24', '#e879f9', 168, 24],
          ['M 178 102 C 194 74 200 52 202 32', '#c084fc', 202, 32],
          ['M 190 106 C 212 84 226 62 232 44', '#e879f9', 232, 44],
        ].map(([d, stroke, tx, ty], idx) => (
          <g key={`b${idx}`}>
            <path d={d} stroke={stroke} strokeWidth="10" strokeLinecap="round" fill="none" />
            <circle cx={tx} cy={ty} r="4.2" fill="#fde047" />
          </g>
        ))}

        {/* Front row bright coral-pink finger tentacles */}
        {[
          ['M 108 110 C 84 98 68 84 58 68', '#f472b6', 58, 68],
          ['M 120 108 C 102 86 90 66 86 48', '#fb7185', 86, 48],
          ['M 136 106 C 124 80 120 58 118 38', '#f472b6', 118, 38],
          ['M 152 106 C 152 78 152 54 152 30', '#fb7185', 152, 30],
          ['M 168 106 C 180 80 184 58 186 38', '#f472b6', 186, 38],
          ['M 184 108 C 202 86 214 66 218 48', '#fb7185', 218, 48],
          ['M 196 110 C 220 98 236 84 246 68', '#f472b6', 246, 68],
        ].map(([d, stroke, tx, ty], idx) => (
          <g key={`f${idx}`}>
            <path d={d} stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" fill="none" />
            <path d={d} stroke={stroke} strokeWidth="8.5" strokeLinecap="round" fill="none" />
            <circle cx={tx} cy={ty} r="3.8" fill="#fef08a" />
          </g>
        ))}
      </g>

      {/* Fleshy cylindrical rose-crimson pedal column stalk */}
      <path
        d="M 104 106 C 110 124 108 140 98 154 C 132 162 172 162 206 154 C 196 140 194 124 200 106 C 172 116 132 116 104 106 Z"
        fill={`url(#${uid}-anm-stalk)`}
        {...ST}
      />
      <ellipse cx="152" cy="106" rx="48" ry="10" fill="#f472b6" {...ST_THIN} />
      <ellipse cx="152" cy="106" rx="18" ry="4" fill="#831843" />
      <path d="M 126 118 L 122 150 M 152 120 L 152 154 M 178 118 L 182 150" stroke="#9d174d" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'clam': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-clm-shell`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="55%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      {/* Shallow golden sandy seabed */}
      <path d="M 0 132 Q 76 122 152 130 T 304 128 L 304 192 L 0 192 Z" fill="#fde68a" />
      <GroundShadow cx={152} cy={156} rx={76} ry={11} opacity={0.14} />

      {/* Siphon water bubbles puffing gently */}
      <circle cx="234" cy="112" r="4.5" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.6" className="vv-anim-steam" />
      <circle cx="244" cy="92" r="3.2" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.5" className="vv-anim-steam-2" />

      {/* Lower parted clam rim + soft cream mantle peek */}
      <path
        d="M 80 116 C 84 152 220 152 224 116 C 194 138 110 138 80 116 Z"
        fill="#b45309"
        {...ST}
      />
      <path
        d="M 92 124 C 122 146 182 146 212 124 C 186 138 118 138 92 124 Z"
        fill="#fed7aa"
        {...ST_THIN}
      />

      {/* Smooth symmetrical rounded-fan Clam shell with concentric growth bands */}
      <path
        d="M 152 38 C 126 38 74 74 78 114 C 82 144 222 144 226 114 C 230 74 178 38 152 38 Z"
        fill={`url(#${uid}-clm-shell)`}
        {...ST}
      />
      {/* Concentric caramel growth bands (classic Hamaguri clam!) */}
      <path d="M 118 68 C 134 56 170 56 186 68" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.65" />
      <path d="M 100 86 C 124 70 180 70 204 86" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M 88 104 C 118 86 186 86 216 104" stroke="#b45309" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.72" />
      <path d="M 86 120 C 120 104 184 104 218 120" stroke="#b45309" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.75" />

      {/* Glossy porcelain umbo highlight */}
      <ellipse cx="136" cy="58" rx="14" ry="6" transform="rotate(-24 136 58)" fill="#ffffff" opacity="0.8" />
    </VocabSvgCanvas>
  ),

  'crab': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Sunny beach sand below shallow aqua surf */}
      <path d="M 0 118 Q 76 110 152 118 T 304 116 L 304 192 L 0 192 Z" fill="#fde68a" />
      <path d="M 0 118 Q 76 110 152 118 T 304 116" stroke="#ffffff" strokeWidth="3" />
      <GroundShadow cx={152} cy={156} rx={88} ry={10} opacity={0.12} />

      {/* Scuttling Red Crab with stalked eyes, 8 jointed legs, and 2 raised pincers */}
      <g className="vv-box vv-anim-wave">
        {/* 4 pairs of jointed red walking legs */}
        {[
          'M 108 108 L 72 98 L 48 118',
          'M 104 118 L 66 116 L 44 138',
          'M 108 128 L 72 132 L 54 154',
          'M 116 134 L 88 146 L 76 164',
          'M 196 108 L 232 98 L 256 118',
          'M 200 118 L 238 116 L 260 138',
          'M 196 128 L 232 132 L 250 154',
          'M 188 134 L 216 146 L 228 164',
        ].map((d, idx) => (
          <path key={idx} d={d} stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        ))}
        {[
          'M 108 108 L 72 98 L 48 118',
          'M 104 118 L 66 116 L 44 138',
          'M 108 128 L 72 132 L 54 154',
          'M 116 134 L 88 146 L 76 164',
          'M 196 108 L 232 98 L 256 118',
          'M 200 118 L 238 116 L 260 138',
          'M 196 128 L 232 132 L 250 154',
          'M 188 134 L 216 146 L 228 164',
        ].map((d, idx) => (
          <path key={`s${idx}`} d={d} stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.85" />
        ))}

        {/* Raised cheliped arms + open V-pincer claws */}
        <path d="M 116 92 L 88 74" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
        <path d="M 116 92 L 88 74" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
        <path
          d="M 88 74 C 66 74 56 54 68 38 L 80 56 L 96 40 C 106 54 102 72 88 74 Z"
          fill="#ef4444"
          {...ST}
        />

        <path d="M 188 92 L 216 74" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
        <path d="M 188 92 L 216 74" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
        <path
          d="M 216 74 C 238 74 248 54 236 38 L 224 56 L 208 40 C 198 54 202 72 216 74 Z"
          fill="#ef4444"
          {...ST}
        />

        {/* Stalked eyes */}
        <line x1="136" y1="84" x2="134" y2="66" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        <line x1="168" y1="84" x2="170" y2="66" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        <circle cx="134" cy="64" r="6.5" fill="#ffffff" {...ST} />
        <circle cx="134" cy="64" r="3.2" fill="#1e2f47" />
        <circle cx="170" cy="64" r="6.5" fill="#ffffff" {...ST} />
        <circle cx="170" cy="64" r="3.2" fill="#1e2f47" />

        {/* Wide scalloped hexagonal-oval red carapace */}
        <path
          d="M 96 106 C 98 84 122 76 152 76 C 182 76 206 84 208 106 C 208 128 184 142 152 142 C 120 142 96 128 96 106 Z"
          fill="#ef4444"
          {...ST}
        />
        <path d="M 114 94 C 134 84 170 84 190 94" stroke="#fca5a5" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <path d="M 138 114 Q 152 122 166 114" {...ST} fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'jellyfish': (uid) => (
    <VocabSvgCanvas bg="#0f172a">
      <defs>
        <linearGradient id={`${uid}-jlf-bell`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="55%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#f472b6" />
        </linearGradient>
      </defs>

      {/* Bioluminescent deep-sea plankton sparkles */}
      <circle cx="52" cy="48" r="2.2" fill="#67e8f9" className="vv-anim-twinkle" />
      <circle cx="252" cy="68" r="2.5" fill="#e879f9" className="vv-anim-twinkle-2" />
      <circle cx="68" cy="144" r="1.8" fill="#c084fc" />
      <circle cx="236" cy="148" r="2" fill="#67e8f9" className="vv-anim-twinkle" />

      {/* Drifting Bioluminescent Jellyfish */}
      <g className="vv-box vv-anim-float">
        {/* Delicate trailing outer tentacles */}
        <g className="vv-anim-wave-delay">
          {[
            ['M 102 88 C 94 114 106 142 92 172', '#38bdf8'],
            ['M 118 90 C 110 120 124 146 114 176', '#e879f9'],
            ['M 186 90 C 194 120 180 146 190 176', '#e879f9'],
            ['M 202 88 C 210 114 198 142 212 172', '#38bdf8'],
          ].map(([d, color], idx) => (
            <path key={idx} d={d} stroke={color} strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.88" />
          ))}
        </g>

        {/* Four ruffled central pink-lavender oral arms */}
        <path
          d="M 136 88 C 126 108 142 128 130 154 C 138 158 146 144 144 124 C 142 108 150 98 148 88 Z"
          fill="#f472b6"
          opacity="0.85"
          {...ST_THIN}
        />
        <path
          d="M 156 88 C 154 106 164 126 154 162 C 164 164 172 146 168 124 C 166 108 174 98 168 88 Z"
          fill="#f9a8d4"
          opacity="0.88"
          {...ST_THIN}
        />

        {/* Translucent domed umbrella bell with scalloped 6-lobe margin */}
        <path
          d="M 90 86 C 88 42 116 20 152 20 C 188 20 216 42 214 86 Q 204 94 194 86 Q 184 94 173 86 Q 162 94 152 86 Q 142 94 131 86 Q 120 94 110 86 Q 100 94 90 86 Z"
          fill={`url(#${uid}-jlf-bell)`}
          opacity="0.92"
          {...ST}
        />

        {/* Radial umbrella canals + glossy dome highlight */}
        <path d="M 152 22 C 134 40 122 62 120 86" stroke="#ffffff" strokeWidth="1.6" opacity="0.45" fill="none" />
        <path d="M 152 22 L 152 86" stroke="#ffffff" strokeWidth="1.6" opacity="0.45" />
        <path d="M 152 22 C 170 40 182 62 184 86" stroke="#ffffff" strokeWidth="1.6" opacity="0.45" fill="none" />
        <path d="M 110 54 C 118 36 134 28 150 28" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" opacity="0.8" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'lobster': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Cool sandy seabed backdrop */}
      <circle cx="62" cy="44" r="6" fill="#bae6fd" />
      <circle cx="248" cy="158" r="8" fill="#bae6fd" />
      <GroundShadow cx={152} cy={104} rx={116} ry={34} opacity={0.08} />

      {/* Horizontal Overhead Clawed Lobster with 2 huge front claws, segmented tail, and 5-blade tail fan */}
      <g>
        {/* Long sweeping red antennae */}
        <path d="M 206 88 C 234 62 178 24 98 28" stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M 206 104 C 234 130 178 168 98 164" stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" fill="none" />

        {/* 4 pairs of jointed walking legs */}
        {[
          'M 142 78 L 128 54 L 114 48',
          'M 156 76 L 148 50 L 138 42',
          'M 170 76 L 168 50 L 162 40',
          'M 184 78 L 188 54 L 186 44',
          'M 142 114 L 128 138 L 114 144',
          'M 156 116 L 148 142 L 138 150',
          'M 170 116 L 168 142 L 162 152',
          'M 184 114 L 188 138 L 186 148',
        ].map((d, idx) => (
          <path key={idx} d={d} stroke="#b91c1c" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        ))}

        {/* Two MASSIVE heavy asymmetrical front lobster claws */}
        {/* Upper crusher claw */}
        <path d="M 192 80 L 214 62" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" />
        <path d="M 192 80 L 214 62" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
        <path
          d="M 212 62 C 216 40 246 30 274 44 C 278 46 276 52 268 53 L 244 54 L 268 62 C 274 64 272 70 264 72 C 240 78 216 74 212 62 Z"
          fill="#ef4444"
          {...ST}
        />
        {/* Lower ripper claw */}
        <path d="M 192 112 L 214 130" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" />
        <path d="M 192 112 L 214 130" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
        <path
          d="M 212 130 C 216 118 242 114 268 120 C 276 122 276 128 268 130 L 244 136 L 270 140 C 278 142 278 148 270 152 C 244 162 216 150 212 130 Z"
          fill="#ef4444"
          {...ST}
        />

        {/* Broad 5-blade tail fan (uropods + telson) on left */}
        <ellipse cx="46" cy="76" rx="18" ry="8" transform="rotate(24 46 76)" fill="#b91c1c" {...ST_THIN} />
        <ellipse cx="46" cy="116" rx="18" ry="8" transform="rotate(-24 46 116)" fill="#b91c1c" {...ST_THIN} />
        <ellipse cx="42" cy="86" rx="19" ry="8" transform="rotate(10 42 86)" fill="#dc2626" {...ST_THIN} />
        <ellipse cx="42" cy="106" rx="19" ry="8" transform="rotate(-10 42 106)" fill="#dc2626" {...ST_THIN} />
        <ellipse cx="40" cy="96" rx="20" ry="8" fill="#ef4444" {...ST_THIN} />

        {/* 5 armored overlapping abdominal tail segments */}
        {[64, 80, 96, 112, 128].map((sx, i) => (
          <rect
            key={sx}
            x={sx}
            y={79 - i * 1}
            width="19"
            height={34 + i * 2}
            rx="7"
            fill={i % 2 === 0 ? '#dc2626' : '#ef4444'}
            {...ST_THIN}
          />
        ))}

        {/* Cylindrical cephalothorax carapace + pointed rostrum + bead eyes */}
        <path
          d="M 140 74 C 164 68 192 72 206 86 L 222 96 L 206 106 C 192 120 164 124 140 118 Z"
          fill="#b91c1c"
          {...ST}
        />
        <path d="M 166 74 Q 158 96 166 118" stroke="#7f1d1d" strokeWidth="2" fill="none" />
        <circle cx="206" cy="84" r="3.4" fill="#0f172a" stroke="#ffffff" strokeWidth="1" />
        <circle cx="206" cy="108" r="3.4" fill="#0f172a" stroke="#ffffff" strokeWidth="1" />
      </g>
    </VocabSvgCanvas>
  ),

  'mussel': (uid) => (
    <VocabSvgCanvas bg="#eff6ff">
      <defs>
        <linearGradient id={`${uid}-msl-shell`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="55%" stopColor="#312e81" />
          <stop offset="100%" stopColor="#4338ca" />
        </linearGradient>
      </defs>

      {/* Tidepool coastal rock + golden byssal threads */}
      <path d="M 24 192 L 44 142 Q 96 128 164 144 L 224 192 Z" fill="#94a3b8" {...ST} />
      <path d="M 104 142 L 88 158 M 110 144 L 102 162 M 116 144 L 118 162" stroke="#b45309" strokeWidth="2.2" strokeLinecap="round" />

      {/* Cluster of 3 Elongated Asymmetrical Indigo-Violet Mussels */}
      {/* Back upright mussel */}
      <path
        d="M 114 142 C 104 102 108 46 138 30 C 164 18 180 54 166 102 C 156 126 134 138 114 142 Z"
        fill="#1e1b4b"
        {...ST}
      />
      <path d="M 122 86 C 130 62 148 48 160 56" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Left tilted mussel */}
      <path
        d="M 108 144 C 76 118 52 76 68 52 C 84 30 120 56 128 104 C 130 124 120 138 108 144 Z"
        fill={`url(#${uid}-msl-shell)`}
        {...ST}
      />
      <path d="M 76 74 C 86 60 104 66 112 86" stroke="#818cf8" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 84 96 C 94 84 110 88 118 106" stroke="#6366f1" strokeWidth="1.8" strokeLinecap="round" fill="none" />

      {/* Foreground slightly-parted mussel revealing signature warm orange mantle rim */}
      <path
        d="M 120 146 C 162 156 226 138 242 108 C 248 96 238 82 220 82 C 182 82 142 114 120 146 Z"
        fill="#1e1b4b"
        {...ST}
      />
      {/* Warm golden-orange mussel meat/mantle peek */}
      <path
        d="M 146 136 C 180 140 220 126 234 102 C 222 94 186 104 146 136 Z"
        fill="#fb923c"
        {...ST_THIN}
      />
      {/* Upper valve of foreground mussel */}
      <path
        d="M 118 144 C 142 104 186 68 224 76 C 244 80 244 104 218 122 C 190 140 150 146 118 144 Z"
        fill={`url(#${uid}-msl-shell)`}
        {...ST}
      />
      <path d="M 156 116 C 180 94 208 86 222 94" stroke="#818cf8" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M 142 128 C 168 110 198 104 214 110" stroke="#6366f1" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M 168 96 C 186 84 206 80 218 84" stroke="#c7d2fe" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7" />
    </VocabSvgCanvas>
  ),

  'octopus': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <rect width="304" height="192" fill="#bae6fd" opacity="0.45" />
      <circle cx="64" cy="48" r="4" fill="#ffffff" opacity="0.75" className="vv-anim-steam" />
      <circle cx="242" cy="42" r="3" fill="#ffffff" opacity="0.75" className="vv-anim-steam-2" />

      {/* Crimson-Coral Octopus with bulbous tilted head & 8 curling sucker-lined arms */}
      <g className="vv-box vv-anim-float">
        {/* Back 4 curling arms */}
        <path d="M 128 96 C 92 92 58 76 46 96 C 38 110 56 118 66 108" stroke="#be123c" strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M 136 104 C 106 124 88 158 64 156 C 50 154 52 138 64 138" stroke="#be123c" strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M 168 104 C 198 124 216 158 240 156 C 254 154 252 138 240 138" stroke="#be123c" strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M 176 96 C 212 92 246 76 258 96 C 266 110 248 118 238 108" stroke="#be123c" strokeWidth="11" strokeLinecap="round" fill="none" />

        {/* Front 4 curling arms with outlines */}
        {[
          'M 132 100 C 96 104 62 126 42 122 C 28 118 34 102 48 106',
          'M 144 106 C 130 134 118 168 96 168 C 82 168 84 150 96 150',
          'M 160 106 C 174 134 186 168 208 168 C 222 168 220 150 208 150',
          'M 172 100 C 208 104 242 126 262 122 C 276 118 270 102 256 106',
        ].map((d, idx) => (
          <g key={idx}>
            <path d={d} stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" fill="none" />
            <path d={d} stroke="#e11d48" strokeWidth="9.5" strokeLinecap="round" fill="none" />
          </g>
        ))}

        {/* Pale pink circular suction cups along the arms */}
        {[
          [82, 114], [66, 121], [50, 123],
          [124, 140], [116, 156], [104, 166],
          [180, 140], [188, 156], [200, 166],
          [222, 114], [238, 121], [254, 123],
        ].map(([sx, sy], idx) => (
          <circle key={idx} cx={sx} cy={sy} r="3.2" fill="#ffe4e6" stroke="#be123c" strokeWidth="1.2" />
        ))}

        {/* Bulbous tilted rounded mantle head + siphon + big expressive eyes */}
        <path
          d="M 118 76 C 110 42 134 20 164 24 C 192 28 204 54 190 80 C 184 90 182 98 176 104 L 128 104 C 122 98 122 88 118 76 Z"
          fill="#e11d48"
          {...ST}
        />
        {/* Side funnel siphon */}
        <path d="M 188 74 L 202 70 L 200 80 L 184 84 Z" fill="#be123c" {...ST_THIN} />

        {/* Glossy mantle spots & highlight */}
        <circle cx="168" cy="42" r="5" fill="#fda4af" opacity="0.55" />
        <circle cx="180" cy="56" r="3.8" fill="#fda4af" opacity="0.55" />
        <path d="M 130 48 C 136 34 150 28 164 30" stroke="#fda4af" strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Expressive eyes with horizontal octopus pupils */}
        <circle cx="138" cy="84" r="7.5" fill="#fef9c3" {...ST} />
        <rect x="134" y="82.5" width="8" height="3.2" rx="1.6" fill="#1e2f47" />
        <circle cx="166" cy="84" r="7.5" fill="#fef9c3" {...ST} />
        <rect x="162" y="82.5" width="8" height="3.2" rx="1.6" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'oyster': (uid) => (
    <VocabSvgCanvas bg="#f0f9ff">
      <defs>
        <radialGradient id={`${uid}-oys-pearl`} cx="38%" cy="34%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="58%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </radialGradient>
        <linearGradient id={`${uid}-oys-nacre`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#fae8ff" />
        </linearGradient>
      </defs>

      <GroundShadow cx={152} cy={166} rx={88} ry={10} opacity={0.13} />

      {/* Rough, Crinkled Grey Oyster hinged open to reveal iridescent nacre & a glowing Pearl */}
      <g>
        {/* Upper rough scalloped oyster valve tilted open */}
        <path
          d="M 88 98 Q 74 78 86 58 Q 92 38 116 34 Q 136 20 162 28 Q 188 22 206 42 Q 226 56 216 80 Q 222 92 206 100 Z"
          fill="#94a3b8"
          {...ST}
        />
        {/* Inner pearlescent nacre of upper valve */}
        <path
          d="M 98 96 C 92 70 116 42 154 42 C 190 42 208 70 200 96 Z"
          fill={`url(#${uid}-oys-nacre)`}
          {...ST_THIN}
        />

        {/* Lower cupped rough rock-like oyster shell */}
        <path
          d="M 74 106 Q 64 124 82 140 Q 98 160 126 158 Q 152 168 180 158 Q 208 160 222 140 Q 240 122 226 104 Q 192 94 152 94 Q 110 94 74 106 Z"
          fill="#64748b"
          {...ST}
        />
        {/* Rough foliated exterior ridges */}
        <path d="M 92 144 Q 124 152 154 150 Q 184 152 212 142" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" fill="none" />

        {/* Iridescent mother-of-pearl lower basin */}
        <ellipse cx="152" cy="118" rx="64" ry="22" fill={`url(#${uid}-oys-nacre)`} {...ST_THIN} />

        {/* Luminous Spherical White Pearl + twinkling sparkles */}
        <ellipse cx="152" cy="128" rx="20" ry="6" fill="#94a3b8" opacity="0.35" />
        <circle cx="152" cy="110" r="19" fill={`url(#${uid}-oys-pearl)`} {...ST} />
        <circle cx="145" cy="103" r="5" fill="#ffffff" />

        <StarFourPoint cx={182} cy={88} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
        <StarFourPoint cx={118} cy={82} r={7} fill="#38bdf8" className="vv-anim-twinkle-2" />
      </g>
    </VocabSvgCanvas>
  ),

  'sea creatures': (uid) => (
    <VocabSvgCanvas bg="#0284c7">
      <defs>
        <linearGradient id={`${uid}-sc-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="65%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sc-sea)`} />

      {/* Golden sandy seabed + coral silhouette */}
      <path d="M 0 154 Q 84 144 168 154 T 304 150 L 304 192 L 0 192 Z" fill="#fde68a" />
      <path d="M 162 154 L 162 128 M 162 140 L 150 130 M 162 136 L 174 126" stroke="#a855f7" strokeWidth="5.5" strokeLinecap="round" />

      {/* 1. Glowing Jellyfish top-left */}
      <g className="vv-box vv-anim-float">
        <path d="M 48 56 C 48 34 80 34 80 56 Z" fill="#e879f9" {...ST_THIN} />
        <path d="M 54 56 Q 50 72 56 84 M 64 56 Q 68 72 62 86 M 74 56 Q 78 72 72 84" stroke="#f9a8d4" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>

      {/* 2. Tropical Fish top-right */}
      <g className="vv-box vv-anim-float-delay">
        <path d="M 212 52 L 198 42 L 202 52 L 198 62 L 212 52 C 222 38 248 38 258 52 C 248 66 222 66 212 52 Z" fill="#fbbf24" {...ST_THIN} />
        <path d="M 230 42 L 230 62" stroke="#2563eb" strokeWidth="4" />
        <circle cx="247" cy="50" r="2" fill="#1e2f47" />
      </g>

      {/* 3. Golden Seahorse center-left */}
      <path
        d="M 42 104 L 52 106 C 50 112 44 114 44 122 C 44 130 38 138 44 142 C 48 144 50 138 46 136 C 36 136 32 124 36 114 C 36 106 38 100 42 104 Z"
        fill="#fbbf24"
        {...ST_THIN}
      />

      {/* 4. Friendly Coral Octopus center */}
      <g className="vv-box vv-anim-float">
        <path d="M 128 96 Q 108 108 102 102 M 136 100 Q 124 120 114 118 M 156 100 Q 168 120 178 118 M 164 96 Q 184 108 190 102" stroke="#fb7185" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <circle cx="146" cy="82" r="18" fill="#f43f5e" {...ST_THIN} />
        <circle cx="140" cy="84" r="2.5" fill="#1e2f47" />
        <circle cx="152" cy="84" r="2.5" fill="#1e2f47" />
      </g>

      {/* 5. Five-armed Orange Starfish bottom-left on sand */}
      <polygon
        points="92,144 97,156 110,157 100,165 103,178 92,171 81,178 84,165 74,157 87,156"
        fill="#f97316"
        {...ST_THIN}
      />

      {/* 6. Little Red Crab bottom-right on sand */}
      <g className="vv-box vv-anim-wave">
        <path d="M 212 162 L 200 170 M 214 168 L 204 176 M 248 162 L 260 170 M 246 168 L 256 176" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
        <path d="M 216 154 L 206 142 M 244 154 L 254 142" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="204" cy="139" r="4.5" fill="#ef4444" {...ST_THIN} />
        <circle cx="256" cy="139" r="4.5" fill="#ef4444" {...ST_THIN} />
        <ellipse cx="230" cy="160" rx="18" ry="11" fill="#ef4444" {...ST_THIN} />
        <circle cx="224" cy="150" r="2.2" fill="#1e2f47" />
        <circle cx="236" cy="150" r="2.2" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'sea urchin': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Tidepool rocky ledge */}
      <path d="M 16 192 L 38 148 Q 152 134 266 148 L 288 192 Z" fill="#cbd5e1" {...ST} />
      <GroundShadow cx={152} cy={150} rx={68} ry={9} opacity={0.18} />

      {/* Spiny Purple-Black Sea Urchin with dense crown of needle-sharp radiating spines */}
      <g>
        {/* 25 radiating needle spines across a 270-degree fan */}
        {Array.from({ length: 25 }, (_, i) => {
          const deg = -216 + i * 10.5
          const rad = (deg * Math.PI) / 180
          const len = i % 2 === 0 ? 74 : 60
          const x1 = 152 + Math.cos(rad) * 26
          const y1 = 118 + Math.sin(rad) * 22
          const x2 = 152 + Math.cos(rad) * len
          const y2 = 118 + Math.sin(rad) * len
          const perp = rad + Math.PI / 2
          const bx1 = x1 + Math.cos(perp) * 3.2
          const by1 = y1 + Math.sin(perp) * 3.2
          const bx2 = x1 - Math.cos(perp) * 3.2
          const by2 = y1 - Math.sin(perp) * 3.2
          return (
            <polygon
              key={i}
              points={`${bx1.toFixed(1)},${by1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} ${bx2.toFixed(1)},${by2.toFixed(1)}`}
              fill={i % 2 === 0 ? '#3b0764' : '#6b21a8'}
              stroke="#1e2f47"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
          )
        })}

        {/* Globular dark aubergine test (body) + pentaradial tubercle beads */}
        <ellipse cx="152" cy="120" rx="36" ry="28" fill="#3b0764" {...ST} />
        <ellipse cx="152" cy="116" rx="28" ry="20" fill="#581c87" />
        {[-18, 0, 18].map((dx) => (
          <g key={dx}>
            <circle cx={152 + dx} cy="104" r="2" fill="#c084fc" />
            <circle cx={152 + dx * 1.15} cy="114" r="2.2" fill="#c084fc" />
            <circle cx={152 + dx * 1.2} cy="124" r="2" fill="#c084fc" />
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'shrimp': (uid) => (
    <VocabSvgCanvas bg="#f0f9ff">
      <defs>
        <linearGradient id={`${uid}-shr-body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f97316" />
          <stop offset="55%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#fed7aa" />
        </linearGradient>
      </defs>

      <circle cx="246" cy="48" r="4" fill="#bae6fd" className="vv-anim-steam" />
      <circle cx="258" cy="34" r="2.8" fill="#bae6fd" className="vv-anim-steam-2" />

      {/* Curved C-Shaped Translucent Coral-Orange Shrimp / Prawn */}
      <g className="vv-box vv-anim-float">
        {/* Long sweeping delicate antennae */}
        <path d="M 218 58 C 194 20 108 18 58 44" stroke="#ea580c" strokeWidth="1.9" strokeLinecap="round" fill="none" />
        <path d="M 222 64 C 266 64 282 104 252 138" stroke="#ea580c" strokeWidth="1.9" strokeLinecap="round" fill="none" />

        {/* Delicate front walking legs + feathery swimmerets inside C-curve */}
        {[
          'M 178 78 L 194 98 L 188 110',
          'M 166 80 L 178 102 L 172 114',
          'M 154 82 L 162 104 L 154 114',
        ].map((d, idx) => (
          <path key={idx} d={d} stroke="#fb923c" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        ))}
        {[
          [128, 94, 142, 106],
          [122, 108, 138, 114],
          [128, 122, 144, 122],
        ].map(([x1, y1, x2, y2], idx) => (
          <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fdba74" strokeWidth="3.2" strokeLinecap="round" />
        ))}

        {/* Neat pinched shrimp tail fan */}
        <path
          d="M 150 144 L 178 138 L 170 152 L 182 162 L 148 156 Z"
          fill="#ea580c"
          {...ST}
        />

        {/* 5 curved overlapping abdominal shell segments + carapace + serrated rostrum */}
        <path
          d="M 152 154 C 110 156 84 128 86 92 C 88 58 122 38 164 40 L 210 46 L 244 42 L 220 56 L 232 62 C 222 76 198 82 168 80 C 138 78 120 90 120 108 C 120 124 134 136 156 138 Z"
          fill={`url(#${uid}-shr-body)`}
          {...ST}
        />

        {/* Segment separation curves */}
        <path d="M 160 40 C 154 54 156 68 164 80" stroke="#c2410c" strokeWidth="2" fill="none" />
        <path d="M 126 48 C 128 64 134 74 144 82" stroke="#c2410c" strokeWidth="1.9" fill="none" />
        <path d="M 98 68 C 108 78 118 84 128 90" stroke="#c2410c" strokeWidth="1.9" fill="none" />
        <path d="M 86 98 C 100 102 110 104 120 106" stroke="#c2410c" strokeWidth="1.9" fill="none" />
        <path d="M 98 130 C 110 124 118 120 126 118" stroke="#c2410c" strokeWidth="1.9" fill="none" />

        {/* Glossy black shrimp bead eye */}
        <circle cx="208" cy="56" r="4.4" fill="#0f172a" stroke="#ffffff" strokeWidth="1.2" />
        <circle cx="206.8" cy="54.8" r="1.3" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'squid': (uid) => (
    <VocabSvgCanvas bg="#0f172a">
      <defs>
        <linearGradient id={`${uid}-sqd-mantle`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#fda4af" />
          <stop offset="55%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#e11d48" />
        </linearGradient>
      </defs>

      {/* Jet-propulsion water lines */}
      <line x1="88" y1="74" x2="54" y2="96" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
      <line x1="168" y1="146" x2="136" y2="168" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" opacity="0.45" />

      {/* Torpedo-Shaped Squid (Yari-ika) with diamond spearhead tail fins, 8 arms, and 2 extra-long clubbed tentacles */}
      <g className="vv-box vv-anim-float">
        {/* 2 extra-long feeding tentacles with clubbed sucker ends */}
        <path
          d="M 122 118 C 92 134 68 138 40 140 C 30 140 26 146 36 150 C 48 152 58 146 66 142"
          stroke="#fb7185"
          strokeWidth="4.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 132 126 C 108 150 86 164 60 172 C 50 175 48 168 58 163 C 68 158 78 158 88 154"
          stroke="#fb7185"
          strokeWidth="4.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* 8 shorter pointed squid arms */}
        {[
          'M 118 110 C 98 114 82 112 68 118',
          'M 122 114 C 100 122 86 126 72 132',
          'M 126 120 C 106 132 94 140 80 148',
          'M 132 124 C 116 140 106 150 94 158',
          'M 138 128 C 126 144 118 154 110 162',
        ].map((d, idx) => (
          <path key={idx} d={d} stroke="#f43f5e" strokeWidth="5" strokeLinecap="round" fill="none" />
        ))}

        {/* Squid head + two large lateral silvery-blue eyes + siphon */}
        <ellipse cx="136" cy="112" rx="18" ry="15" transform="rotate(-34 136 112)" fill="#fda4af" {...ST} />
        <path d="M 152 114 L 162 124 L 154 128 L 144 120 Z" fill="#fb7185" {...ST_THIN} />

        {/* Diamond/spearhead terminal tail fins at pointed top-right apex */}
        <polygon
          points="262,28 202,28 192,62 232,88 264,78"
          fill="#be123c"
          {...ST}
        />

        {/* Long tapered conical torpedo mantle */}
        <path
          d="M 134 94 L 262 28 L 158 124 C 146 120 138 110 134 94 Z"
          fill={`url(#${uid}-sqd-mantle)`}
          {...ST}
        />

        {/* Chromatophore speckles & mantle highlight */}
        <line x1="154" y1="92" x2="236" y2="46" stroke="#ffe4e6" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
        <circle cx="182" cy="84" r="1.8" fill="#9f1239" />
        <circle cx="198" cy="72" r="2" fill="#9f1239" />
        <circle cx="214" cy="64" r="1.7" fill="#9f1239" />

        {/* Large lateral squid eyes */}
        <circle cx="126" cy="106" r="5.5" fill="#e0f2fe" {...ST_THIN} />
        <circle cx="126" cy="106" r="2.8" fill="#0f172a" />
        <circle cx="142" cy="120" r="5.5" fill="#e0f2fe" {...ST_THIN} />
        <circle cx="142" cy="120" r="2.8" fill="#0f172a" />
      </g>
    </VocabSvgCanvas>
  ),

  'starfish': () => {
    const cx = 160
    const cy = 102
    const pts = Array.from({ length: 10 }, (_, i) => {
      const a = ((-90 + i * 36 + 10) * Math.PI) / 180
      const r = i % 2 === 0 ? 64 : 25
      return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`
    }).join(' ')

    return (
      <VocabSvgCanvas bg="#fde68a">
        {/* Sunny golden sand + foaming turquoise surf lapping top-left corner */}
        <path d="M 0 0 L 146 0 Q 116 46 68 68 Q 28 86 0 92 Z" fill="#38bdf8" />
        <path
          d="M 148 0 Q 118 48 70 70 Q 30 88 0 94"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          className="vv-anim-wave"
        />
        <circle cx="236" cy="48" r="2" fill="#d97706" opacity="0.4" />
        <circle cx="72" cy="154" r="2.2" fill="#d97706" opacity="0.4" />
        <circle cx="254" cy="148" r="1.8" fill="#d97706" opacity="0.4" />

        {/* Drop shadow + Plump 5-Armed Coral-Orange Starfish with cream ossicle bumps */}
        <polygon points={pts} transform="translate(4 6)" fill="#92400e" opacity="0.18" />
        <polygon points={pts} fill="#f97316" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />

        {/* Central pentagon ring + 5 rows of raised cream ossicle dots */}
        <circle cx={cx} cy={cy} r="12" fill="none" stroke="#ffedd5" strokeWidth="2.4" />
        {Array.from({ length: 5 }, (_, arm) => {
          const a = ((-90 + arm * 72 + 10) * Math.PI) / 180
          return [18, 30, 42, 52].map((dist, j) => (
            <circle
              key={`${arm}-${j}`}
              cx={(cx + Math.cos(a) * dist).toFixed(1)}
              cy={(cy + Math.sin(a) * dist).toFixed(1)}
              r={3.2 - j * 0.45}
              fill="#fef3c7"
              stroke="#c2410c"
              strokeWidth="1"
            />
          ))
        })}
      </VocabSvgCanvas>
    )
  },

  /* ========================================================================
     Group 3: Body parts and environments (9 terms)
     ======================================================================== */
  'claw(s)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Subtle circular focus backdrop */}
      <circle cx="152" cy="96" r="76" fill="#fee2e2" opacity="0.5" />

      {/* LEFT Large Articulated Crustacean Pincer Claw (open) */}
      <g>
        <path d="M 56 192 L 74 142" stroke="#1e2f47" strokeWidth="18" strokeLinecap="round" />
        <path d="M 56 192 L 74 142" stroke="#dc2626" strokeWidth="13" strokeLinecap="round" />

        {/* Movable inner finger (dactyl) */}
        <path
          d="M 94 118 C 114 96 122 68 106 46 C 102 42 98 46 100 54 L 104 76 L 94 82 L 100 92 L 86 108 Z"
          fill="#ef4444"
          {...ST}
        />

        {/* Heavy outer propodus palm + fixed finger */}
        <path
          d="M 64 142 C 42 118 38 78 62 44 C 66 38 72 42 70 50 L 66 72 L 76 80 L 68 90 L 78 98 C 86 106 96 112 102 124 C 106 136 92 150 76 148 Z"
          fill="#ef4444"
          {...ST}
        />
        <path d="M 54 114 C 50 92 52 72 60 56" stroke="#fca5a5" strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="92" cy="118" r="3" fill="#1e2f47" />
      </g>

      {/* RIGHT Large Articulated Crustacean Pincer Claw with animated snapping hinge! */}
      <g>
        <path d="M 248 192 L 230 142" stroke="#1e2f47" strokeWidth="18" strokeLinecap="round" />
        <path d="M 248 192 L 230 142" stroke="#dc2626" strokeWidth="13" strokeLinecap="round" />

        {/* Hinged movable pincer finger snapping open/shut */}
        <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '210px 118px' }}>
          <path
            d="M 210 118 C 190 96 182 68 198 46 C 202 42 206 46 204 54 L 200 76 L 210 82 L 204 92 L 218 108 Z"
            fill="#ef4444"
            {...ST}
          />
        </g>

        {/* Heavy outer propodus palm + fixed finger */}
        <path
          d="M 240 142 C 262 118 266 78 242 44 C 238 38 232 42 234 50 L 238 72 L 228 80 L 236 90 L 226 98 C 218 106 208 112 202 124 C 198 136 212 150 228 148 Z"
          fill="#ef4444"
          {...ST}
        />
        <path d="M 250 114 C 254 92 252 72 244 56" stroke="#fca5a5" strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="212" cy="118" r="3" fill="#1e2f47" />

        {/* Pinch motion arc + snap sparks */}
        <path d="M 184 52 A 34 34 0 0 1 224 34" stroke="#285bcc" strokeWidth="2.2" strokeDasharray="4 4" strokeLinecap="round" fill="none" />
        <line x1="216" y1="36" x2="216" y2="26" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="206" y1="40" x2="198" y2="32" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'fin': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Desaturated/muted blueprint fish body for anatomical context */}
      <g opacity="0.78">
        <path
          d="M 74 118 L 38 92 L 48 118 L 38 144 L 74 118 C 98 84 184 80 246 114 C 252 117 252 121 246 124 C 184 158 98 154 74 118 Z"
          fill="#e2e8f0"
          stroke="#94a3b8"
          strokeWidth="2.2"
          strokeDasharray="6 4"
          strokeLinejoin="round"
        />
        <circle cx="220" cy="112" r="4" fill="#94a3b8" />
        <path d="M 196 98 C 188 112 188 126 196 140" stroke="#94a3b8" strokeWidth="1.8" fill="none" />
      </g>

      {/* Pulsing highlight halo directly behind the target Dorsal Fin */}
      <circle cx="152" cy="64" r="30" fill="#fbbf24" opacity="0.28" className="vv-box vv-anim-pulse-ring" />

      {/* Vividly Highlighted Rayed Dorsal FIN (primary focal target!) */}
      <g>
        <path
          d="M 112 90 C 118 52 142 32 178 36 C 174 54 176 72 186 90 C 162 86 136 86 112 90 Z"
          fill="#fbbf24"
          stroke="#1e2f47"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Crisp internal fin-ray spines */}
        <line x1="126" y1="88" x2="132" y2="52" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
        <line x1="140" y1="87" x2="148" y2="44" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
        <line x1="154" y1="87" x2="162" y2="42" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
        <line x1="168" y1="88" x2="173" y2="52" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Bold red callout arrow pointing straight to the dorsal fin */}
      <DirectionArrow x1={238} y1={42} x2={188} y2={56} color="#ef4444" width={3.8} head={9} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'gill': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-gill-loupe`}>
          <circle cx="228" cy="96" r="48" />
        </clipPath>
      </defs>

      {/* Muted fish head/torso profile on left facing left */}
      <path
        d="M 184 68 C 128 64 68 74 36 98 L 50 104 L 38 110 C 68 132 128 140 184 134"
        fill="#dbeafe"
        stroke="#64748b"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="68" cy="92" r="4.5" fill="#ffffff" stroke="#475569" strokeWidth="1.6" />
      <circle cx="67" cy="92" r="2.2" fill="#1e2f47" />

      {/* Water intake arrow into mouth */}
      <DirectionArrow x1={12} y1={104} x2={34} y2={104} color="#0284c7" width={2.8} head={6} className="vv-anim-slide-right" />

      {/* 4 bright red curved gill slits on fish neck + target ring */}
      {[106, 113, 120, 127].map((gx) => (
        <path key={gx} d={`M ${gx} 88 Q ${gx + 6} 102 ${gx} 116`} stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      ))}
      <circle cx="116" cy="102" r="20" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 3" />

      {/* Connector lines to circular magnifying zoom loupe */}
      <line x1="128" y1="86" x2="196" y2="56" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="4 4" />
      <line x1="128" y1="118" x2="196" y2="136" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="4 4" />

      {/* Magnifying Zoom Loupe showing close-up respiratory GILL arches & water flow */}
      <circle cx="228" cy="100" r="48" fill="#0f172a" opacity="0.08" />
      <g clipPath={`url(#${uid}-gill-loupe)`}>
        <rect x="180" y="48" width="96" height="96" fill="#eff6ff" />
        {/* Animated oxygenated water streams passing through gills */}
        <g className="vv-anim-slide-right" opacity="0.75">
          <path d="M 184 78 L 268 78" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 8" />
          <path d="M 184 96 L 268 96" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 8" />
          <path d="M 184 114 L 268 114" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 8" />
        </g>

        {/* 4 zoomed crimson respiratory gill arches with filament fringes */}
        {[200, 218, 236, 254].map((gx) => (
          <g key={gx}>
            <path
              d={`M ${gx} 62 Q ${gx + 14} 96 ${gx} 130`}
              stroke="#dc2626"
              strokeWidth="6.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M ${gx - 2} 62 Q ${gx + 12} 96 ${gx - 2} 130`}
              stroke="#fca5a5"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        ))}
      </g>
      <circle cx="228" cy="96" r="48" fill="none" stroke="#ef4444" strokeWidth="3.4" />
    </VocabSvgCanvas>
  ),

  'scale (fish)': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-scl-loupe`}>
          <circle cx="218" cy="96" r="54" />
        </clipPath>
        <linearGradient id={`${uid}-scl-tile`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0d9488" />
        </linearGradient>
      </defs>

      {/* Muted reference fish on left + highlighted square flank sample */}
      <path
        d="M 44 102 L 20 82 L 28 102 L 20 122 L 44 102 C 62 76 118 74 150 98 C 154 101 154 103 150 106 C 118 130 62 128 44 102 Z"
        fill="#e2e8f0"
        stroke="#64748b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="132" cy="98" r="3" fill="#64748b" />
      <rect x="78" y="90" width="24" height="24" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.4" />

      {/* Zoom connector lines */}
      <line x1="102" y1="90" x2="184" y2="52" stroke="#0284c7" strokeWidth="1.8" strokeDasharray="4 4" />
      <line x1="102" y1="114" x2="184" y2="140" stroke="#0284c7" strokeWidth="1.8" strokeDasharray="4 4" />

      {/* Circular Magnifying Loupe showing Shingled Iridescent Fish SCALES */}
      <circle cx="218" cy="100" r="54" fill="#0f172a" opacity="0.08" />
      <g clipPath={`url(#${uid}-scl-loupe)`}>
        <rect x="164" y="42" width="108" height="108" fill="#0369a1" />
        {[0, 1, 2, 3, 4].map((row) => {
          const y = 48 + row * 24
          const offset = (row % 2) * 16
          return [-1, 0, 1, 2, 3].map((col) => {
            const cx = 172 + col * 32 + offset
            return (
              <g key={`${row}-${col}`}>
                <circle
                  cx={cx}
                  cy={y}
                  r="19"
                  fill={`url(#${uid}-scl-tile)`}
                  stroke="#1e2f47"
                  strokeWidth="2.2"
                />
                <path
                  d={`M ${cx - 11} ${y + 4} A 12 12 0 0 0 ${cx + 11} ${y + 4}`}
                  stroke="#e0f2fe"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.75"
                />
              </g>
            )
          })
        })}
        <StarFourPoint cx={204} cy={78} r={8} fill="#ffffff" className="vv-anim-twinkle" />
        <StarFourPoint cx={238} cy={112} r={7} fill="#fef08a" className="vv-anim-twinkle-2" />
      </g>
      <circle cx="218" cy="96" r="54" fill="none" stroke="#0284c7" strokeWidth="3.6" />
    </VocabSvgCanvas>
  ),

  'shell': (uid) => (
    <VocabSvgCanvas bg="#fef9c3">
      <defs>
        <linearGradient id={`${uid}-shl-fan`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="60%" stopColor="#fdba74" />
          <stop offset="100%" stopColor="#ffedd5" />
        </linearGradient>
      </defs>

      {/* Warm beach sand */}
      <path d="M 0 128 Q 76 120 152 128 T 304 126 L 304 192 L 0 192 Z" fill="#fde68a" />
      <GroundShadow cx={152} cy={156} rx={98} ry={12} opacity={0.14} />

      {/* Left/Center Hero Fluted Scallop Seashell */}
      <g>
        {/* Bottom scallop auricles (ears) */}
        <polygon points="94,136 156,136 146,152 104,152" fill="#fed7aa" {...ST} />
        {/* Scalloped fan body */}
        <path
          d="M 125 144 L 68 86 Q 72 68 88 64 Q 96 48 114 48 Q 125 36 138 48 Q 156 48 164 64 Q 180 68 184 86 L 125 144 Z"
          fill={`url(#${uid}-shl-fan)`}
          {...ST}
        />
        {/* Radiating scallop shell ribs */}
        {[86, 102, 118, 134, 150, 166].map((rx) => (
          <line
            key={rx}
            x1="125"
            y1="142"
            x2={rx}
            y2={Math.abs(rx - 126) * 0.42 + 52}
            stroke="#c2410c"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* Foreground Whorled Spiral Conch Seashell with rosy aperture */}
      <g>
        <path
          d="M 156 146 C 154 122 174 102 198 96 L 248 76 L 232 118 C 228 142 204 160 176 158 C 162 158 156 152 156 146 Z"
          fill="#fef3c7"
          {...ST}
        />
        {/* Spiral whorl suture ridges */}
        <path d="M 204 94 C 208 106 216 114 230 116" {...ST_THIN} fill="none" />
        <path d="M 222 86 C 224 96 230 102 238 104" {...ST_THIN} fill="none" />
        {/* Pearlescent pink inner aperture */}
        <ellipse
          cx="188"
          cy="136"
          rx="24"
          ry="13"
          transform="rotate(-20 188 136)"
          fill="#f472b6"
          {...ST_THIN}
        />
        <path d="M 172 140 C 182 134 196 130 206 132" stroke="#be185d" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'aquarium': (uid) => (
    <VocabSvgCanvas bg="#0f172a">
      <defs>
        <linearGradient id={`${uid}-aqm-glass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="60%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
      </defs>

      {/* Illuminated Panoramic Arched Public Aquarium Glass Viewing Wall */}
      <rect
        x="22"
        y="16"
        width="260"
        height="130"
        rx="16"
        fill={`url(#${uid}-aqm-glass)`}
        stroke="#475569"
        strokeWidth="3.5"
      />

      {/* Underwater sunbeams + coral/kelp silhouettes inside the giant tank */}
      <polygon points="56,18 92,18 124,144 78,144" fill="#ffffff" opacity="0.14" />
      <polygon points="184,18 214,18 242,144 204,144" fill="#ffffff" opacity="0.12" />
      <path d="M 24 134 Q 88 124 152 134 T 280 132 L 280 144 L 24 144 Z" fill="#075985" />
      <path d="M 46 140 Q 40 118 48 102 M 54 140 Q 62 122 56 108" stroke="#0d9488" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M 248 140 L 248 118 M 248 128 L 238 120 M 248 126 L 258 118" stroke="#f43f5e" strokeWidth="4" strokeLinecap="round" />

      {/* Swimming ray, shark & colorful fish inside the aquarium glass */}
      <g className="vv-box vv-anim-float">
        {/* Gliding ray */}
        <path d="M 78 64 L 106 44 L 128 62 L 104 78 Z" fill="#0f172a" opacity="0.55" />
        <line x1="78" y1="64" x2="56" y2="74" stroke="#0f172a" strokeWidth="2" opacity="0.55" />
        {/* Cruising shark */}
        <path d="M 164 56 L 150 48 L 154 56 L 150 64 L 164 56 C 178 48 206 48 222 56 C 206 64 178 64 164 56 Z" fill="#0f172a" opacity="0.5" />
        <polygon points="186,51 192,40 198,51" fill="#0f172a" opacity="0.5" />
        {/* Bright orange & yellow aquarium fish */}
        <path d="M 126 98 L 118 92 L 120 98 L 118 104 L 126 98 C 134 90 148 90 154 98 C 148 106 134 106 126 98 Z" fill="#fbbf24" />
        <path d="M 208 92 L 200 86 L 202 92 L 200 98 L 208 92 C 214 86 226 86 232 92 C 226 98 214 98 208 92 Z" fill="#fb923c" />
      </g>

      {/* Rising tank bubble streams */}
      <circle cx="88" cy="112" r="2.8" fill="#bae6fd" className="vv-anim-steam" />
      <circle cx="226" cy="116" r="2.5" fill="#bae6fd" className="vv-anim-steam-2" />

      {/* Architectural vertical steel glass mullions */}
      <line x1="108" y1="16" x2="108" y2="146" stroke="#1e293b" strokeWidth="4" />
      <line x1="196" y1="16" x2="196" y2="146" stroke="#1e293b" strokeWidth="4" />

      {/* Indoor gallery floor, cyan light reflection, railing & visitor silhouettes */}
      <rect x="0" y="146" width="304" height="46" fill="#0f172a" />
      <polygon points="22,148 282,148 298,192 6,192" fill="#0ea5e9" opacity="0.18" />
      <line x1="36" y1="158" x2="268" y2="158" stroke="#475569" strokeWidth="2.2" />

      {/* Parent & pointing child silhouettes admiring the aquarium */}
      <circle cx="136" cy="140" r="8" fill="#090d16" />
      <path d="M 122 192 L 125 152 Q 136 148 147 152 L 150 192 Z" fill="#090d16" />
      <circle cx="166" cy="152" r="6.5" fill="#090d16" />
      <path d="M 156 192 L 158 162 Q 166 158 174 162 L 176 192 Z" fill="#090d16" />
      <path d="M 171 164 L 184 148" stroke="#090d16" strokeWidth="4.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'coral': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* White coral-sand mound at base */}
      <path d="M 28 192 Q 152 142 276 192 Z" fill="#fde68a" {...ST_THIN} />
      <GroundShadow cx={152} cy={168} rx={94} ry={9} opacity={0.13} />

      {/* Left Lavender Tubular Pipe Coral */}
      <g>
        <rect x="62" y="114" width="12" height="48" rx="6" transform="rotate(-14 68 138)" fill="#a855f7" {...ST_THIN} />
        <rect x="76" y="104" width="12" height="56" rx="6" transform="rotate(-5 82 132)" fill="#c084fc" {...ST_THIN} />
        <rect x="90" y="118" width="11" height="44" rx="5.5" transform="rotate(6 95 140)" fill="#a855f7" {...ST_THIN} />
      </g>

      {/* Center Sculptural Branching Crimson-Salmon Staghorn / Precious Coral */}
      <g>
        {/* Dark outline layer for crisp unified branching tree */}
        {[
          'M 138 164 L 138 92',
          'M 138 128 C 110 122 96 98 94 68',
          'M 104 98 C 86 92 76 78 74 60',
          'M 114 112 C 116 92 118 74 116 54',
          'M 138 102 C 138 74 132 50 128 30',
          'M 138 96 C 154 74 164 52 164 28',
          'M 138 122 C 166 114 184 92 190 62',
          'M 168 102 C 174 84 176 68 176 50',
          'M 152 68 C 146 54 146 42 148 32',
        ].map((d, idx) => (
          <path key={`o${idx}`} d={d} stroke="#1e2f47" strokeWidth="15" strokeLinecap="round" fill="none" />
        ))}
        {[
          'M 138 164 L 138 92',
          'M 138 128 C 110 122 96 98 94 68',
          'M 104 98 C 86 92 76 78 74 60',
          'M 114 112 C 116 92 118 74 116 54',
          'M 138 102 C 138 74 132 50 128 30',
          'M 138 96 C 154 74 164 52 164 28',
          'M 138 122 C 166 114 184 92 190 62',
          'M 168 102 C 174 84 176 68 176 50',
          'M 152 68 C 146 54 146 42 148 32',
        ].map((d, idx) => (
          <path key={`f${idx}`} d={d} stroke="#f43f5e" strokeWidth="10.2" strokeLinecap="round" fill="none" />
        ))}
        {/* Coral polyp pore dots & branch tip highlights */}
        {[
          [74, 60], [94, 68], [116, 54], [128, 30], [148, 32], [164, 28], [176, 50], [190, 62],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="2.6" fill="#fda4af" />
        ))}
      </g>

      {/* Right Foreground Golden Grooved Brain Coral Dome */}
      <g>
        <path
          d="M 166 164 C 164 126 186 106 212 106 C 238 106 256 126 254 164 Z"
          fill="#fbbf24"
          {...ST}
        />
        {/* Sinuous labyrinthine brain-coral grooves */}
        <path d="M 182 148 Q 192 134 204 144 T 226 136 T 242 148" stroke="#b45309" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M 186 128 Q 202 118 214 128 T 238 126" stroke="#b45309" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M 198 156 Q 212 148 228 156" stroke="#b45309" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'ocean': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-ocn-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#fef9c3" />
        </linearGradient>
      </defs>

      {/* Wide open horizon sky + Sun + distant clouds (zero land on horizon!) */}
      <rect x="0" y="0" width="304" height="70" fill={`url(#${uid}-ocn-sky)`} />
      <SunWithRays cx={232} cy={38} r={14} rayLen={6} />
      <path d="M 32 48 A 12 12 0 0 1 54 42 A 15 15 0 0 1 82 48 Z" fill="#ffffff" opacity="0.88" />
      <path d="M 118 54 A 9 9 0 0 1 134 50 A 11 11 0 0 1 154 54 Z" fill="#ffffff" opacity="0.8" />

      {/* Boundless Open Ocean Depth Bands below unbroken horizon y=70 */}
      <rect x="0" y="70" width="304" height="24" fill="#0284c7" />
      <rect x="0" y="94" width="304" height="32" fill="#0369a1" />
      <rect x="0" y="126" width="304" height="66" fill="#1e3a8a" />

      {/* Shimmering golden sunlight path across open water */}
      <line x1="216" y1="76" x2="248" y2="76" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
      <line x1="210" y1="86" x2="254" y2="86" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
      <line x1="218" y1="98" x2="246" y2="98" stroke="#fef08a" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />

      {/* Rolling ocean swells & curling whitecap wave crests */}
      <g className="vv-anim-wave">
        <path
          d="M -16 102 Q 24 88 64 102 T 144 102 T 224 102 T 320 102"
          stroke="#38bdf8"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M 48 96 Q 64 90 78 97 M 208 96 Q 224 90 238 97" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      </g>

      <g className="vv-anim-wave-delay">
        <path
          d="M -16 138 Q 34 118 84 138 T 184 138 T 284 138 L 320 192 L -16 192 Z"
          fill="#1d4ed8"
        />
        <path
          d="M -16 138 Q 34 118 84 138 T 184 138 T 284 138"
          stroke="#93c5fd"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 22 128 Q 42 120 58 130 M 122 128 Q 142 120 158 130 M 222 128 Q 242 120 258 130"
          stroke="#ffffff"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      <path
        d="M 0 168 Q 48 154 96 168 T 192 168 T 288 168 L 304 168 L 304 192 L 0 192 Z"
        fill="#172554"
      />
    </VocabSvgCanvas>
  ),

  'reef': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-rf-dropoff`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2dd4bf" />
          <stop offset="45%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Split shallow turquoise lagoon + deep-ocean barrier drop-off below waterline y=56 */}
      <rect x="0" y="56" width="304" height="136" fill={`url(#${uid}-rf-dropoff)`} />

      {/* Shallow submerged rocky barrier REEF ridge rising almost to the water surface + steep drop-off wall */}
      <path
        d="M 0 92 L 38 78 L 86 70 L 146 68 L 194 74 L 222 104 L 236 148 L 248 192 L 0 192 Z"
        fill="#475569"
        {...ST}
      />
      {/* Terraced limestone reef shelves */}
      <path d="M 0 122 L 62 110 L 134 104 L 198 118 L 222 150 L 0 156 Z" fill="#64748b" {...ST_THIN} />
      <path d="M 0 156 L 88 146 L 172 152 L 214 192 L 0 192 Z" fill="#334155" {...ST_THIN} />

      {/* Rich reef ecosystem: brain coral domes, staghorn branches, plate corals & purple sponges */}
      {/* Golden grooved brain coral dome (left crest) */}
      <g>
        <path d="M 32 82 C 32 64 66 64 66 82 Z" fill="#fbbf24" {...ST_THIN} />
        <path d="M 39 76 Q 45 70 50 76 T 60 76" stroke="#b45309" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </g>
      {/* Crimson branching staghorn coral (center-left crest) */}
      <g>
        <path d="M 88 76 L 88 58 M 88 68 L 78 60 M 88 66 L 98 59 M 94 63 L 96 54" stroke="#1e2f47" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M 88 76 L 88 58 M 88 68 L 78 60 M 88 66 L 98 59 M 94 63 L 96 54" stroke="#f43f5e" strokeWidth="4.2" strokeLinecap="round" fill="none" />
      </g>
      {/* Layered violet table coral + tube sponges (center crest) */}
      <g>
        <rect x="128" y="64" width="12" height="12" rx="3" fill="#7e22ce" {...ST_THIN} />
        <ellipse cx="134" cy="64" rx="22" ry="6.5" fill="#a855f7" {...ST_THIN} />
        <ellipse cx="134" cy="63" rx="14" ry="3.2" fill="#d8b4fe" opacity="0.7" />
      </g>
      {/* Warm orange branching reef coral (right crest) */}
      <g>
        <path d="M 176 76 L 179 58 M 177 68 L 167 61 M 178 66 L 189 60" stroke="#1e2f47" strokeWidth="6.6" strokeLinecap="round" fill="none" />
        <path d="M 176 76 L 179 58 M 177 68 L 167 61 M 178 66 L 189 60" stroke="#fb923c" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
      {/* Lower terrace turquoise anemone tuft + rose sea fan */}
      <g>
        <path d="M 96 112 C 94 94 126 94 124 112 Z" fill="#14b8a6" {...ST_THIN} />
        <path d="M 102 106 Q 110 99 118 106" stroke="#99f6e4" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M 164 118 L 166 96 M 165 108 L 155 100 M 166 105 L 176 98 M 165 100 L 160 92" stroke="#1e2f47" strokeWidth="6.2" strokeLinecap="round" fill="none" />
        <path d="M 164 118 L 166 96 M 165 108 L 155 100 M 166 105 L 176 98 M 165 100 L 160 92" stroke="#ec4899" strokeWidth="3.6" strokeLinecap="round" fill="none" />
        {/* Swaying green kelp blades on lower left shelf */}
        <path d="M 46 148 Q 38 134 46 122 M 54 148 Q 62 136 56 124" stroke="#10b981" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      </g>

      {/* Tiny reef fish darting off the steep reef wall into the blue */}
      <g className="vv-box vv-anim-float">
        <path d="M 244 92 L 236 88 L 238 92 L 236 96 L 244 92 Q 252 86 260 92 Q 252 98 244 92 Z" fill="#fde047" />
        <path d="M 262 114 L 254 110 L 256 114 L 254 118 L 262 114 Q 270 108 278 114 Q 270 120 262 114 Z" fill="#fb923c" />
        <path d="M 248 136 L 240 132 L 242 136 L 240 140 L 248 136 Q 256 130 264 136 Q 256 142 248 136 Z" fill="#38bdf8" />
      </g>

      {/* Ocean surface waves BREAKING in white surf foam right over the shallow submerged reef crest! */}
      <g className="vv-anim-wave">
        <path
          d="M 0 56 Q 38 48 76 56 T 152 56 T 228 56 T 304 56"
          stroke="#0284c7"
          strokeWidth="2.8"
          fill="none"
        />
        <path
          d="M 58 56 Q 78 44 98 56 Q 122 44 148 56 Q 172 46 196 56"
          stroke="#ffffff"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="88" cy="48" r="3" fill="#ffffff" />
        <circle cx="136" cy="46" r="3.5" fill="#ffffff" />
        <circle cx="178" cy="49" r="2.8" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
