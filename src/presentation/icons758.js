const icons={
 sales:'<path d="M3 7h18l-4-4M21 17H3l4 4M21 7l-4 4M3 17l4-4"/>',
 market:'<path d="M3 9l2-6h14l2 6v2a3 3 0 01-6 0 3 3 0 01-6 0 3 3 0 01-6 0zM5 14v7h14v-7M9 21v-5h6v5"/>',
 store:'<path d="M3 21V8l9-5 9 5v13M3 21h18M7 15h10v6M7 11h10"/>',
 bank:'<path d="M2 9l10-6 10 6H2zM5 12v7m7-7v7m7-7v7M2 21h20"/>',
 salvage:'<path d="M14 6a5 5 0 006 6l-9 9-3-3 9-9a5 5 0 01-6-6l3 3zM3 3l6 6M3 6l3-3"/>',
 auctions:'<path d="m7 3 9 9m-7-7 4-4 8 8-4 4M5 16l9-9M3 21h16m-14-3h12v3"/>',
 events:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-9 3 1 2 2 .3-1.5 1.5.4 2-1.9-1-1.9 1 .4-2L9 15l2-.3z"/>',
 club:'<path d="m3 7 5 4 4-7 4 7 5-4-2 13H5zM5 16h14"/>',
 updates:'<path d="M20 11a8 8 0 10-3 6M20 3v8h-8M12 7v5l4 2"/>',
 profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0116 0v2z"/>',
 admin:'<path d="m12 2 8 4v7c0 4-8 9-8 9s-8-5-8-9V6zM9 12l2 2 4-5"/>',
 studio:'<path d="m4 20 5-5 6-9 3-3 3 3-3 3-9 6-5 5zM4 4l4 4m-4 2 3 1m4-7 1 3"/>',
 stock:'<path d="m3 13 2-6 2-2h10l2 2 2 6v6h-3v-2H6v2H3zM3 13h18M7 15h1m8 0h1"/>',
 chat:'<path d="M4 4h16v12H10l-6 4zM8 9h8M8 12h5"/>',
 progression:'<path d="m3 18 6-6 4 4 8-11m-6 0h6v6"/>',
 bell:'<path d="M5 17h14l-2-3V9a5 5 0 00-10 0v5zM10 20h4"/>',
 cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M5 12h1m12 0h1"/>',
 pistons:'<path d="M4 3h10v7H4zM4 6h10m-5 4 4 5 5-3 3 3-8 6-4-4z"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 focus:'<path d="M9 3H3v6M15 3h6v6M3 15v6h6m12-6v6h-6"/>',
 telemetry:'<path d="M3 12h4l3-7 4 14 3-7h4"/>'
};
export function icon758(id){return '<svg class="icon758" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[id]||icons.menu)+'</svg>';}
