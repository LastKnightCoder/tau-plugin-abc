import { Music } from "lucide-react";
import {
  defineEditorElement,
  defineEditorExtension,
  insertSourceBlock,
  sourceBlockParagraphBehavior,
  type EditorDragPreviewData,
} from "@tau/plugins";
import { t } from "../i18n";
import { AbcBlock } from "./AbcBlock";
import { scoreHtml } from "../render/render";
import type { AbcElement } from "./types";

function extractAbcTitle(content: string): string {
  const match = content.match(/^\s*T:\s*(.+)$/m);
  return match?.[1]?.trim() ?? "";
}

export const abcExtension = defineEditorExtension({
  id: "tau.abc",
  elements: [
    defineEditorElement<AbcElement>({
      type: "abc",
      dataVersion: 1,
      collaboration: { textFields: ["content"] },
      kind: "block",
      drag: {
        self: true,
        children: true,
        preview: (element): EditorDragPreviewData => {
          const label = t("block.title");
          const title = extractAbcTitle(element.content);
          if (title) return { label, text: title, icon: "audio" };
          return element.content.trim()
            ? { label, text: element.content, variant: "code", icon: "audio" }
            : { label, icon: "audio" };
        },
      },
      isVoid: true,
      isEmpty: (element) => !element.content,
      render: (props) => <AbcBlock {...props} />,
    }),
  ],
  blockPanel: [
    {
      icon: Music,
      title: "音乐标注",
      keywords: ["abc", "music", "音乐", "乐谱"],
      description: "ABC 记谱法",
      onClick: (editor) => {
        insertSourceBlock(editor, {
          type: "abc",
          content: "",
          children: [{ type: "formatted", text: "" }],
        });
      },
    },
  ],
  behaviorsFor: { paragraph: sourceBlockParagraphBehavior("abc") },
  htmlSerializers: [{ type: "abc", toHtml: scoreHtml }],
});
