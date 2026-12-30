export function isPdf(url: string) {
  return /\.pdf(?:$|[?#])/i.test(url);
}
