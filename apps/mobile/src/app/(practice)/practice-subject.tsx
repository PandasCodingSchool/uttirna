import { Redirect } from 'expo-router';

export default function PracticeSubjectScreen() {
  return <Redirect href={{ pathname: '/practice', params: { tab: 'subject' } }} />;
}
