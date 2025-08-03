import { useTheme } from './hooks/useTheme';
import { Header } from './components/Header/Header';
import Profile from './components/Profile/Profile';
import FriendList from './components/FriendList/FriendList';
import TransactionHistory from './components/TransactionHistory/TransactionHistory';

import userData from './data/userData.json';
import friends from './data/friends.json';
import transactions from './data/transactions.json';

import './App.css';

const App = () => {
  const [theme, toggle] = useTheme();

  return (
    <>
      <Header theme={theme} toggle={toggle} />
      <Profile
        name={userData.username}
        tag={userData.tag}
        location={userData.location}
        image={userData.avatar}
        stats={userData.stats}
      />
      <hr />
      <FriendList friends={friends} />
      <hr />
      <TransactionHistory items={transactions} />
    </>
  );
};

export default App;
