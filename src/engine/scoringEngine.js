export class ScoringEngine {
  constructor() {
    this.xp = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.hearts = 3;
    this.questionsAnswered = 0;
    this.correctAnswers = 0;
  }

  answerCorrect() {
    this.streak++;
    this.maxStreak = Math.max(this.maxStreak, this.streak);
    this.correctAnswers++;
    this.questionsAnswered++;
    
    // XP calculation with streak multiplier
    const baseXP = 10;
    const multiplier = this.getStreakMultiplier();
    const earnedXP = Math.floor(baseXP * multiplier);
    this.xp += earnedXP;
    
    return { xp: earnedXP, streak: this.streak };
  }

  answerIncorrect() {
    this.streak = 0;
    this.hearts = Math.max(0, this.hearts - 1);
    this.questionsAnswered++;
    
    return { hearts: this.hearts, gameOver: this.hearts === 0 };
  }

  getStreakMultiplier() {
    if (this.streak >= 5) return 2.0;
    if (this.streak >= 3) return 1.5;
    return 1.0;
  }

  getStreakDisplay() {
    return `${this.getStreakMultiplier()}x`;
  }

  getAccuracy() {
    if (this.questionsAnswered === 0) return 0;
    return (this.correctAnswers / this.questionsAnswered) * 100;
  }

  getStars() {
    const accuracy = this.getAccuracy();
    if (accuracy >= 90) return 3;
    if (accuracy >= 70) return 2;
    if (accuracy >= 50) return 1;
    return 0;
  }

  reset() {
    this.hearts = 3;
    this.streak = 0;
    this.questionsAnswered = 0;
    this.correctAnswers = 0;
  }

  resetForNewWorld() {
    this.reset();
  }
}
