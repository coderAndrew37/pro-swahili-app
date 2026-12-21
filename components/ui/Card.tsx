interface Props {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  as?: "div" | "article" | "li";
}

export const Card = ({
  children,
  className = "",
  hover = false,
  as: Tag = "div",
}: Props) => (
  <Tag className={`card ${hover ? "card-hover" : ""} ${className}`}>
    {children}
  </Tag>
);
