import { useState, type SubmitEvent } from "react";
import "./App.css";
import type { Goal } from "./type";
import { GoalItem } from "./components/GoalItem";
import { Plus, Target } from "lucide-react";
import { toast, Toaster } from "sonner";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "motion/react";

function App() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [text, setText] = useState("");
  function addGoal(e: SubmitEvent) {
    e.preventDefault();
    if (text.trim() === "") return;

    setGoals([...goals, { id: crypto.randomUUID(), text, done: false }]);
    toast.success("Nýtt markmið");
    setText("");
  }

  function toggleGoal(id: string) {
    const next = goals.map((goal) =>
      goal.id === id ? { ...goal, done: !goal.done } : goal,
    );

    if (next.every((g) => g.done)) {
      confetti();
      toast.success("Öll markmið náð!");
    }
    setGoals(next);
  }

  function removeGoal(id: string) {
    setGoals(goals.filter((goal) => goal.id !== id));
    toast("markmið eytt");
  }

  return (
    <main className="app">
      <h1>
        <Target size={32} />
        Markmiðalisti
      </h1>
      <form onSubmit={addGoal}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nýtt markmið"
        />
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus size={18} />
          Bæta við
        </motion.button>
      </form>

      <ul>
        <AnimatePresence>
          {goals.map((goal) => (
            <GoalItem
              key={goal.id}
              goal={goal}
              onToggle={toggleGoal}
              onRemove={removeGoal}
            />
          ))}
        </AnimatePresence>
      </ul>
      <Toaster position="bottom-center" />
    </main>
  );
}

export default App;
