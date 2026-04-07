export interface SDUIConfig {
    type?: string;
    placement?: string;
    props?: Record<string, any>;
    children?: SDUIConfig[];
}
