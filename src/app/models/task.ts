export interface Task {
  id: number;
  name: string;
  description: string;
  cronExpression: string;
  humanReadable: string;
  active: boolean;
}