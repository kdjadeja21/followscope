import type { Metadata } from "next";

import { HowToUseView } from "@/components/how-to-use-view";

export const metadata: Metadata = {
  title: "FollowScope | How to export Instagram data",
  description:
    "Step-by-step: export followers and following from Instagram (JSON), unzip, and upload to FollowScope.",
};

export default function HowToUsePage() {
  return <HowToUseView />;
}
