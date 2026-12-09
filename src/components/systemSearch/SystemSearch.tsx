import { Component, JSX, type ReactNode, InputEvent } from 'react';

import Icon from '../../utils/icons';
import './SystemSearch.css';

interface SearchProps {
  searchValue?: string;
  onSearchChange: (searchValue: string) => void;
}

interface SearchState {
  searchValue: string;
}
export default class SystemSearch extends Component<SearchProps, SearchState> {
  state: SearchState = {
    searchValue: "",
  }
  constructor(props: SearchProps) {
    super(props);
  }

  handleInput(evt: InputEvent<HTMLInputElement>) {
    const inputValue = evt.currentTarget.value;
    this.setState({ searchValue: inputValue });
    console.log(inputValue);
    this.props.onSearchChange(inputValue);
  }

  render():ReactNode|JSX.Element {
    return (
      <>
        <div className='header-search'>
          <Icon name="search" size={16} />
          <input onInput={this.handleInput} type="text" placeholder="Search studies, recommendations, or keywords..." />
        </div>
      </>
    );
  }
}