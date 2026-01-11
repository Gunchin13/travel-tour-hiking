export type Route = {
    path?: string;
    element: React.ReactNode;
    children?: Route[];
    index?: boolean;
};