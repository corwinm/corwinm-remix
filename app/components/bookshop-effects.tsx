export default function BookshopEffects() {
  return (
    <div className="bookshop">
      <div className="window-rain" />
      <svg viewBox="0 0 1983 793" fill="none">
        <defs>
          <radialGradient id="shop-light">
            <stop stopColor="#fffcc6" stopOpacity=".8" />
            <stop offset=".4" stopColor="#ffac41" stopOpacity=".45" />
            <stop offset="1" stopColor="#ff8200" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="shop-lamps" fill="url(#shop-light)">
          <circle cx="1312" cy="170" r="76" />
          <circle cx="1577" cy="170" r="76" />
          <circle cx="1828" cy="170" r="76" />
          <circle cx="1373" cy="371" r="63" />
          <circle cx="1818" cy="371" r="63" />
        </g>
        {/* Each drop and its expanding ring share a clock and an awning seam. */}
        <g className="awning" strokeWidth="3">
          {[1180, 1283, 1431, 1667, 1940].map((x) => (
            <g key={x} transform={`translate(${x} 330)`}>
              <path stroke="#e0eeff" d="M0 0v12" />
              <ellipse stroke="#ffe1a5" cy="310" rx="25" ry="5" />
            </g>
          ))}
        </g>
        <g className="shop-reflections" stroke="#ffdf94" strokeWidth="4">
          <path d="M792 424h9 M877 439h12 M818 681h24 M1256 690h32m9 0h17 M1387 678h20 M1550 708h26 M1811 691h37" />
          <path d="M835 443h11 M862 419h19 M1078 698h21 M1291 672h32 M1372 716h17 M1543 685h18m7 0h31 M1802 711h31" />
        </g>
      </svg>
    </div>
  );
}
