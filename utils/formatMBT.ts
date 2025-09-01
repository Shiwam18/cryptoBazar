export function formatMarketCap(value:number) {
    if (value === null || value === undefined) return "--";

    const absValue = Math.abs(value);
    if (absValue >= 1_000_000_000_000) {
        return (value / 1_000_000_000_000).toFixed(1).replace(/\.0$/, "") + "T";
    } else if (absValue >= 1_000_000_000) {
        return (value / 1_000_000_000).toFixed(1).replace(/\.0$/, "") + "B";
    } else if (absValue >= 1_000_000) {
        return (value / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
    } else {
        return value.toString();
    }
}



export function formatAbs(value:number){
    if(value === null || value === undefined) return 0;

    return Math.abs(value);
}