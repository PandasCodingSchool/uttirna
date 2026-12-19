import { Redirect } from 'expo-router';

export default function SrsSessionScreen() {
  return <Redirect href={{ pathname: '/practice-question', params: { source: 'revision' } }} />;
}
