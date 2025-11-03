import './App.css'
import {Component} from 'react'
import {v4} from 'uuid'

const colors = [
  'purple',
  'yellow',
  'orange',
  'green',
  'peacock-green',
  'red',
  'blue',
]

class App extends Component {
  state = {
    passwordList: [],
    website: '',
    username: '',
    password: '',
    search: '',
    showPassword: false,
  }

  addNewPassword = event => {
    event.preventDefault()
    const {website, username, password} = this.state
    const newPasswordDetail = {
      id: v4(),
      website,
      username,
      password,
      color: colors[Math.floor(Math.random() * colors.length)],
    }

    this.setState(prevState => ({
      passwordList: [...prevState.passwordList, newPasswordDetail],
      website: '',
      username: '',
      password: '',
    }))
  }

  changeWebsiteInput = event => {
    this.setState({website: event.target.value})
  }

  changePasswordInput = event => {
    this.setState({password: event.target.value})
  }

  changeUsernameInput = event => {
    this.setState({username: event.target.value})
  }

  changeSearchValue = event => {
    this.setState({search: event.target.value})
  }

  changeShowPasswordValue = () => {
    this.setState(prevState => ({
      showPassword: !prevState.showPassword,
    }))
  }

  onDeletePassword = id => {
    const {passwordList} = this.state
    const newPasswordList = passwordList.filter(eachItem => eachItem.id !== id)

    this.setState({passwordList: newPasswordList})
  }

  render() {
    const {
      passwordList,
      website,
      username,
      password,
      showPassword,
      search,
    } = this.state

    const filteredPasswordList = passwordList.filter(eachItem =>
      eachItem.website.toLowerCase().includes(search.toLowerCase()),
    )

    return (
      <div className="main-container">
        <div className="logo-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
            className="app-logo"
            alt="app logo"
          />
        </div>
        <div className="input-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
            alt="password manager"
            className="password-manager-sm-img"
          />
          <form className="form-container" onSubmit={this.addNewPassword}>
            <h1 className="heading">Add New Password</h1>
            <div className="input-el-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="Website"
                className="input-el-icon"
              />
              <input
                className="input-el"
                placeholder="Enter Website"
                value={website}
                onChange={this.changeWebsiteInput}
              />
            </div>
            <div className="input-el-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                alt="Username"
                className="input-el-icon"
              />
              <input
                className="input-el"
                placeholder="Enter Username"
                value={username}
                onChange={this.changeUsernameInput}
              />
            </div>
            <div className="input-el-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="Password"
                className="input-el-icon"
              />
              <input
                className="input-el"
                placeholder="Enter Password"
                type="password"
                value={password}
                onChange={this.changePasswordInput}
              />
            </div>
            <button className="custom-btn" type="submit">
              Add
            </button>
          </form>
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
            alt="password manager"
            className="password-manager-lg-img"
          />
        </div>
        <div className="output-container">
          <div className="header">
            <div className="password-count-container">
              <h1 className="heading less-font-size">Your Passwords</h1>
              <p className="count">{passwordList.length}</p>
            </div>
            <div className="search-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                className="search-icon"
                alt="search"
              />
              <input
                type="search"
                className="search-el"
                value={search}
                onChange={this.changeSearchValue}
                placeholder="search"
              />
            </div>
          </div>
          <hr className="hr-line" />
          <div className="show-password-container">
            <label className="label-for-show-password">
              <input
                type="checkbox"
                className="checkbox-el"
                checked={showPassword}
                onChange={this.changeShowPasswordValue}
              />
              Show Passwords
            </label>
            <ul className="password-container">
              {filteredPasswordList.length === 0 ? (
                <div className="no-password-container">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                    className="no-password-img"
                    alt="no passwords"
                  />
                  <p className="no-password">No Passwords</p>
                </div>
              ) : (
                filteredPasswordList.map(eachItem => (
                  <Password
                    key={eachItem.id}
                    detail={eachItem}
                    showPassword={showPassword}
                    onDeletePassword={this.onDeletePassword}
                  />
                ))
              )}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

const Password = props => {
  const {detail, showPassword, onDeletePassword} = props
  const {id, website, username, password, color} = detail

  const deletePassword = () => {
    onDeletePassword(id)
  }

  return (
    <li className="password-detail-container">
      <div className="info-container">
        <div className="initial-container">
          <p className={`initial ${color}`}>{website[0].toUpperCase()}</p>
        </div>
        <div className="detail-container">
          <p className="detail">{website}</p>
          <p className="detail">{username}</p>
          {showPassword ? (
            <p className="detail">{password}</p>
          ) : (
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
              className="stars"
              alt="stars"
            />
          )}
        </div>
      </div>
      <button
        className="delete-btn"
        type="button"
        data-testid="delete"
        onClick={deletePassword}
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          alt="delete"
          className="delete-icon"
        />
      </button>
    </li>
  )
}

export default App
