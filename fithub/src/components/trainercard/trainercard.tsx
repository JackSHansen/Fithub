import { TeamDetails } from "../../types/types";
import styles from "./trainercard.module.scss";

interface TrainerCardProps {
  trainer: TeamDetails["user"];
}

export default function TrainerCard({ trainer }: TrainerCardProps) {
  return (
    <div className={styles.trainer}>
      <img src={trainer.image.url} alt={trainer.name} />
      <div>
        <h4>{trainer.name}</h4>
      </div>
    </div>
  );
}