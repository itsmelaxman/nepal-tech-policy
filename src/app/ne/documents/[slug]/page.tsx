import { reader, readerMetadata, type Props } from "@/lib/reader";

export function generateMetadata(props: Props) { return readerMetadata(props, "ne"); }
export default function DocumentPage(props: Props) { return reader(props, "ne"); }
