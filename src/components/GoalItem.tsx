import { Check, Trash } from "lucide-react";
import type { Goal } from "../type";
import { motion } from "motion/react";

type GoalItemProps = {
  goal: Goal;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

export function GoalItem({ goal, onToggle, onRemove }: GoalItemProps) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.3 }}
      className={`goal ${goal.done ? "goal done" : "goal"}`}
    >
      <span>{goal.text}</span>
      <div className="actions">
        <button onClick={() => onToggle(goal.id)} aria-label="Klárað">
          <Check size={18} />
        </button>
        <button onClick={() => onRemove(goal.id)} aria-label="Eyða">
          <Trash size={18} />
        </button>
      </div>
    </motion.li>
  );
}
