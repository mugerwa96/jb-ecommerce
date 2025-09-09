export function NumberFormatter(data:any) {
    return data.length > 40 ? data.slice(0, 40) + '....' : data;
}
