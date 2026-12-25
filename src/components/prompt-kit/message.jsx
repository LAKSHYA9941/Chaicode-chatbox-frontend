/* prompt-kit message (vendored from prompt-kit.com registry, JS port, trimmed to Message + MessageContent) */
import { cn } from "@/lib/utils";
import { Markdown } from "./markdown";

const Message = ({ children, className, ...props }) => (
  <div className={cn("flex gap-3", className)} {...props}>
    {children}
  </div>
);

const MessageContent = ({ children, markdown = false, className, ...props }) => {
  const classNames = cn(
    "rounded-lg bg-secondary p-2 text-foreground break-words whitespace-normal",
    className
  );

  return markdown ? (
    <Markdown className={classNames} {...props}>
      {children}
    </Markdown>
  ) : (
    <div className={classNames} {...props}>
      {children}
    </div>
  );
};

export { Message, MessageContent };
