import Link from "next/link";
import { UserListItem, TeamListItem } from "../../types/types";
import styles from "./trainerresultcard.module.scss";

interface Props {
  trainer: UserListItem;
  team?: TeamListItem;
}

export default function TrainerResultCard({ trainer, team }: Props) {
  return (
    <Link href={team ? `/class/${team.id}` : "#"} className={styles.item}>
      <img src={trainer.image.url} alt={trainer.name} />
      <div className={styles.textContainer}>
        <h4>{trainer.name}</h4>
        <p>
          {trainer.description ||
            "A highly experienced instructor specializing in fitness and training, guiding students with grace and mindfulness."}
        </p>
      </div>
    </Link>
  );
}