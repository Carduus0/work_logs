export type CardProps = {
  bordered?: boolean;
  closable?: boolean;
  contentClass?: string;
  contentStyle?: string | unknown;
  embedded?: boolean;
  footerClass?: string;
  headerClass?: string;
  headerExtraClass?: string;
  headerExtraStyle?: string | unknown;
  hoverable?: boolean;
  size?: 'small' | 'medium' | 'large' | 'huge'
  tag?: string;
  title?: string;
}
