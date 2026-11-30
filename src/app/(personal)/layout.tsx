import { MarcoPersonal } from "~/sitio/MarcoPersonal";

/** Sitio personal: el mismo marco de siempre */
export default function LayoutPersonal({ children }: LayoutProps<"/">) {
  return <MarcoPersonal>{children}</MarcoPersonal>;
}
