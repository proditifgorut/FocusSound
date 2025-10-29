export interface Sound {
  id: string;
  name: string;
  icon: string;
  color: string;
  volume: number;
  isPlaying: boolean;
  audioUrl?: string;
}

export interface TimerState {
  minutes: number;
  seconds: number;
  isRunning: boolean;
}
