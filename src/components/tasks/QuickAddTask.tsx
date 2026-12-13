import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { useTheme } from "@emotion/react";
import styled from "@emotion/styled";
import { AddRounded, AddTaskRounded } from "@mui/icons-material";
import { Box, Button, InputAdornment, Tooltip } from "@mui/material";
import { useToasterStore } from "react-hot-toast";
import { TASK_NAME_MAX_LENGTH } from "../../constants";
import { UserContext } from "../../contexts/UserContext";
import { Task } from "../../types/user";
import {
  appendTemporaryDomBadge,
  clearQuickDraft,
  generateUUID,
  getFontColor,
  highlightTaskElementInDom,
  loadQuickDraft,
  saveQuickDraft,
  showToast,
  updateDomStatusBanner,
} from "../../utils";
import { SearchInput } from "./tasks.styled";

const QUICK_ADD_STATUS_ID = "quick-add-dom-status";
const QUICK_ADD_FEEDBACK_ID = "quick-add-dom-feedback";

const QuickAddContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;

  @media print {
    display: none;
  }
`;

const QuickAddRow = styled(Box)`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const QuickAddButton = styled(Button)`
  height: 54px;
  min-width: 96px;
  border-radius: 16px;
  font-weight: 600;
  text-transform: none;
  box-shadow: none;
  background-color: ${({ theme }) => theme.primary};
  color: ${({ theme }) => getFontColor(theme.primary)};
  flex-shrink: 0;

  &:hover {
    background-color: ${({ theme }) => theme.primary};
    opacity: 0.9;
    box-shadow: none;
  }
`;

const DomStatusText = styled.span`
  font-size: 12px;
  opacity: 0.75;
  padding-left: 8px;
  color: ${({ theme }) => getFontColor(theme.secondary)};
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;

  &.dom-status-updated {
    opacity: 1;
    font-weight: 600;
  }
`;

/**
 * Quick-add task input with click + Enter key event listeners,
 * direct DOM status/highlight manipulation, and localStorage persistence.
 */
export const QuickAddTask: React.FC = () => {
  const { setUser } = useContext(UserContext);
  const theme = useTheme();
  const { toasts } = useToasterStore();

  const [taskName, setTaskName] = useState<string>(() => loadQuickDraft());

  const inputRef = useRef<HTMLInputElement>(null);
  const addButtonRef = useRef<HTMLButtonElement>(null);

  const handleAddTask = useCallback(() => {
    const trimmedName = taskName.trim();

    if (!trimmedName) {
      updateDomStatusBanner(QUICK_ADD_STATUS_ID, "Enter a task name to add.");
      inputRef.current?.focus();
      showToast("Task name is required.", {
        type: "error",
        id: "quick-task-name-required",
        preventDuplicate: true,
        visibleToasts: toasts,
      });
      return;
    }

    if (trimmedName.length > TASK_NAME_MAX_LENGTH) {
      updateDomStatusBanner(
        QUICK_ADD_STATUS_ID,
        `Max length is ${TASK_NAME_MAX_LENGTH} characters.`,
      );
      showToast(`Name should be less than or equal to ${TASK_NAME_MAX_LENGTH} characters`, {
        type: "error",
        id: "quick-task-name-length",
        preventDuplicate: true,
        visibleToasts: toasts,
      });
      return;
    }

    const newTask: Task = {
      id: generateUUID(),
      done: false,
      pinned: false,
      name: trimmedName,
      color: theme.primary,
      date: new Date(),
    };

    setUser((prevUser) => ({
      ...prevUser,
      tasks: [...prevUser.tasks, newTask],
    }));

    setTaskName("");
    clearQuickDraft();
    updateDomStatusBanner(QUICK_ADD_STATUS_ID, `Added "${trimmedName}" • Saved to localStorage`);
    appendTemporaryDomBadge(QUICK_ADD_FEEDBACK_ID, "Saved ✓");

    showToast(
      <div>
        Added task - <b translate="no">{newTask.name}</b>
      </div>,
      {
        icon: <AddTaskRounded />,
      },
    );

    window.setTimeout(() => {
      highlightTaskElementInDom(newTask.id);
    }, 60);
  }, [setUser, taskName, theme.primary, toasts]);

  // Keep a ref to the latest handler so native DOM event listeners stay fresh.
  const handleAddTaskRef = useRef(handleAddTask);
  useEffect(() => {
    handleAddTaskRef.current = handleAddTask;
  }, [handleAddTask]);

  // Attach native DOM event listeners for click and Enter key.
  useEffect(() => {
    const inputEl = inputRef.current;
    const buttonEl = addButtonRef.current;

    const handleEnterKey = (event: KeyboardEvent) => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        handleAddTaskRef.current();
      }
    };

    const handleAddClick = () => {
      handleAddTaskRef.current();
    };

    inputEl?.addEventListener("keydown", handleEnterKey);
    buttonEl?.addEventListener("click", handleAddClick);

    return () => {
      inputEl?.removeEventListener("keydown", handleEnterKey);
      buttonEl?.removeEventListener("click", handleAddClick);
    };
  }, []);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;
    setTaskName(nextValue);
    saveQuickDraft(nextValue);
    updateDomStatusBanner(
      QUICK_ADD_STATUS_ID,
      nextValue ? "Draft saved to localStorage • Press Enter or click Add" : "Ready • Saved locally",
    );
  };

  return (
    <QuickAddContainer>
      <QuickAddRow>
        <SearchInput
          inputRef={inputRef}
          placeholder="Quick add a task (press Enter)..."
          autoComplete="off"
          value={taskName}
          onChange={handleInputChange}
          error={taskName.length > TASK_NAME_MAX_LENGTH}
          slotProps={{
            input: {
              "aria-label": "Quick add task",
              startAdornment: (
                <InputAdornment position="start">
                  <AddTaskRounded sx={{ color: getFontColor(theme.secondary) }} />
                </InputAdornment>
              ),
            },
          }}
        />
        <Tooltip title="Add task (or press Enter)">
          <QuickAddButton
            ref={addButtonRef}
            type="button"
            variant="contained"
            startIcon={<AddRounded />}
            aria-label="Add quick task"
          >
            Add
          </QuickAddButton>
        </Tooltip>
      </QuickAddRow>
      <div id={QUICK_ADD_FEEDBACK_ID} style={{ display: "flex", alignItems: "center" }}>
        <DomStatusText id={QUICK_ADD_STATUS_ID} aria-live="polite">
          {taskName
            ? "Draft restored from localStorage • Press Enter or click Add"
            : "Press Enter or click Add • Saved in localStorage"}
        </DomStatusText>
      </div>
    </QuickAddContainer>
  );
};
