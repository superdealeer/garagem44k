// Legacy admin references retain the same art in the optimized WebP format.
const duplicate=/^assets\/(classics|custom|legends|luxury|mainstream|premium|prestige|vip)-showroom\.png$/;
export const modernAsset766=value=>typeof value==="string"&&duplicate.test(value)?value.replace(/\.png$/,".webp"):value;
