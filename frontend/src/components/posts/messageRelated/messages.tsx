import MessageHeader from "./message-header";

import { Card } from "@/components/ui/card";

const Messages = () => {
  return (
    <Card className="flex flex-col gap-2 border-none shadow-none">
      <MessageHeader />
    </Card>
  );
};

export default Messages;