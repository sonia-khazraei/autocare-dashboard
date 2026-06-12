import { Modal, Button, Group, Text } from "@mantine/core";

type ConfirmModalProps = {
    opened: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    loading?: boolean;
};

export function ConfirmModal({
    opened,
    onClose,
    onConfirm,
    title = "Confirm action",
    message,
    confirmLabel = "Confirm",
    cancelLabel = "No",
    loading = false,
}: ConfirmModalProps) {
    return (
        <Modal
            opened={opened}
            onClose={onClose}
            title={title}
            centered
        >
            <Text mb="lg">{message}</Text>

            <Group justify="flex-end">
                <Button
                    variant="default"
                    onClick={onClose}
                >
                    {cancelLabel}
                </Button>

                <Button
                    color="red"
                    onClick={onConfirm}
                    loading={loading}
                >
                    {confirmLabel}
                </Button>
            </Group>
        </Modal>
    );
}