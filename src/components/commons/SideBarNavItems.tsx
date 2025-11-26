import {
  Box,
  Boxes,
  CirclePlus,
  ClipboardList,
  ClipboardMinus,
  Database,
  ScrollText,
  ShoppingCart,
  TicketPercent,
  BookUser,
  Package,
  Eye,
  Upload,
  Download,
} from "lucide-react";

type SideBarNavItemsProps = {
  name: string;
  path: string;
  icon?: JSX.Element;
  subItems?: SideBarNavItemsProps[];
};

const SideBarNavItems: SideBarNavItemsProps[] = [
  { name: "Dashboard", path: "/dashboard", icon: <Box /> },

  {
    name: "Products",
    path: " ",
    icon: <ShoppingCart />,
    subItems: [
      {
        name: "Products List",
        path: "/products/view",
        icon: <ClipboardList />,
      },
      { name: "Add Products", path: "/products/add", icon: <ClipboardList /> },
    ],
  },
  {
    name: "Stock",
    path: "",
    icon: <Package />,
    subItems: [
      { name: "Stock Overview", path: "/stock", icon: <Eye /> },

      { name: "Inward List", path: "/stock/inward", icon: <Upload /> },

      { name: "Outward List", path: "/stock/outward", icon: <Download /> },
    ],
  },

  {
    name: "Suppliers & POs",
    path: " ",
    icon: <BookUser />,
    subItems: [
      { name: "Suppliers", path: "/suppliers", icon: <ScrollText /> },
      {
        name: "Purchase Orders",
        path: "/purchase-orders",
        icon: <TicketPercent />,
      },
    ],
  },
];

export default SideBarNavItems;
