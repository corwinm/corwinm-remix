import { Outlet } from "react-router";
import blogStyles from "~/blog.css?url";

export const links = () => [{ rel: "stylesheet", href: blogStyles }];

export default function Blog() {
  return <Outlet />;
}
