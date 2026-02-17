import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "../../../app/store";
import { createSession, switchSession, deleteSession } from "../chatSlice";
import { Button, List, Typography, theme } from "antd";
import { PlusOutlined, MessageOutlined, DeleteOutlined } from "@ant-design/icons";

const { Text } = Typography;

export default function ChatSidebar() {
  const dispatch = useDispatch();
  const { sessions, currentSessionId } = useSelector(
    (state: RootState) => state.chat,
  );
  
  const { token } = theme.useToken();

  const sessionList = Object.values(sessions).sort(
    (a, b) => b.createdAt - a.createdAt,
  );

  return (
    <div style={{ width: 256, background: token.colorBgContainer, padding: 16, borderRight: `1px solid ${token.colorBorderSecondary}`, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Button
        type="primary"
        icon={<PlusOutlined />}
        onClick={() => dispatch(createSession())}
        style={{ marginBottom: 16 }}
        block
      >
        New Chat
      </Button>

      <div style={{ flex: 1, overflowY: "auto" }}>
        <List
          dataSource={sessionList}
          renderItem={(session) => (
            <List.Item
              onClick={() => dispatch(switchSession(session.id))}
              style={{
                cursor: "pointer",
                padding: "8px 12px",
                borderRadius: token.borderRadius,
                background: currentSessionId === session.id ? token.colorPrimaryBg : "transparent",
                border: currentSessionId === session.id ? `1px solid ${token.colorPrimaryBorder}` : "none",
                marginBottom: 4,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              actions={[
                <Button
                    key="delete"
                    type="text"
                    size="small"
                    icon={<DeleteOutlined />}
                    danger
                    onClick={(e) => {
                        e.stopPropagation();
                        dispatch(deleteSession(session.id));
                    }}
                />
              ]}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, overflow: "hidden", flex: 1 }}>
                <MessageOutlined style={{ color: currentSessionId === session.id ? token.colorPrimary : token.colorTextSecondary }} />
                <Text ellipsis style={{ color: currentSessionId === session.id ? token.colorPrimary : token.colorText,  maxWidth: 140 }}>
                    {session.title}
                </Text>
              </div>
            </List.Item>
          )}
        />
      </div>
    </div>
  );
}
