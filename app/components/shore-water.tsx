/** Ripples follow the reflection and shoreline in the original 1774 × 887 artwork. */
export default function ShoreWater() {
  return (
    <svg
      className="shore-water"
      viewBox="0 0 1774 887"
      aria-hidden="true"
      fill="none"
      strokeWidth="3"
    >
      {/* Short, bright reflections below the sun. */}
      <g stroke="#ffface" strokeWidth="4">
        <path d="M1163 485h30m8 0h6 M1106 516h16m5 0h7 M1149 541h19 M1060 561h8m9 0h17 M1132 596h8 M1098 637h18 M1173 662h16 M1417 527h10" />
        <path d="M1109 492h19 M1146 502h5m9 0h21 M1189 531h14 M1116 550h13m5 0h22 M1166 572h19 M1119 619h7 M1242 637h15 M1323 610h11" />
        <path d="M1214 489h13 M1143 521h12 M1077 537h14 M1157 553h24 M1114 574h22m6 0h5 M1143 603h16 M1076 650h25 M1255 657h13m6 0h6" />
        <path d="M1191 498h11 M1097 526h11 M1121 540h24 M1199 546h14 M1124 565h8 M1086 582h18m7 0h11 M1120 632h10 M1305 626h12 M1351 601h9" />
      </g>
      {/* Broader bands of light and shadow in the shallows. */}
      <g className="shallows" stroke="#94edda" strokeOpacity=".62">
        <path d="M824 542h33 M991 572h49 M1267 554h29m8 0h11 M1425 524h24 M904 639h20m6 0h38 M1201 615h39 M1014 684h34" />
        <path d="M965 524h26 M1241 512h32 M1318 582h21m12 0h11 M1492 546h19 M1050 612h30 M949 662h31 M1140 661h36" />
        <path d="M830 612h35 M960 552h38 M1280 529h9m8 0h23 M1456 561h21 M1237 590h35 M1278 633h26 M1065 674h19" />
        <path
          stroke="#075a65"
          d="M936 598h40 M1089 557h17m6 0h14 M1209 538h32 M1323 566h27 M1453 534h31 M1194 642h41 M1019 661h16m8 0h22"
        />
      </g>
      {/* Broken crests follow the two visible stretches of beach. */}
      <g className="waterline" stroke="#ffefaa">
        <path d="M985 714h19m12 -4h17l15 -4h24m9 -4h27l12 -5h22 M1163 692h16l21 -6h22m11 -4h17l14 -5h12 M1291 672h11l18 -8" />
        <path d="M1474 601h12l13 -6h8m5 -8l20 -8 M1537 568l15 -6h6l10 -6 M1572 548l10 -7v-5" />
      </g>
    </svg>
  );
}
