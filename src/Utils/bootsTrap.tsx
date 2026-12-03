// React
import type { ComponentProps } from "react";

// Third Party
import { OverlayTrigger, Tooltip } from "react-bootstrap";

/**
 * Helper function for rendering tooltips
 * @param message The message to display inside the tooltip
 * @param children The React element that triggers the tooltip
 */
export function renderTooltip(message: string, children: ComponentProps<typeof OverlayTrigger>["children"]) {
  return (
    <OverlayTrigger
      placement="auto"
      trigger={["hover", "focus"]}
      overlay={
        <Tooltip id="aa-react-tooltip" className="aa-tooltip">
          {message}
        </Tooltip>
      }
    >
      {children}
    </OverlayTrigger>
  );
}
