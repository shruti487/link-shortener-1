import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import ShortenForm from './components/ShortenForm';
import LinkList from './components/LinkList';
import Analytics from './components/Analytics';

const App = () => {
  return (
    <Router>
      <div>
        <h1>Link Shortener</h1>
        <Switch>
          <Route path="/" exact component={ShortenForm} />
          <Route path="/links" component={LinkList} />
          <Route path="/analytics" component={Analytics} />
        </Switch>
      </div>
    </Router>
  );
};

export default App;