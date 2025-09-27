// Write your JS code here

import {Component} from 'react'
import './index.css'

class RegistrationForm extends Component {
  state = {
    firstName: '',
    lastName: '',
    isFormSubmitted: false,
    isFirstNameError: false,
    isLastNameError: false,
  }

  submitForm = event => {
    event.preventDefault()
    const {lastName, firstName} = this.state
    if (firstName !== '' && lastName !== '') {
      this.setState({
        isFormSubmitted: true,
        isFirstNameError: false,
        isLastNameError: false,
      })
    } else if (firstName !== '' && lastName === '') {
      this.setState({isFirstNameError: false, isLastNameError: true})
    } else if (firstName === '' && lastName !== '') {
      this.setState({isFirstNameError: true, isLastNameError: false})
    } else {
      this.setState({isFirstNameError: true, isLastNameError: true})
    }
  }

  onChangeFirstName = e => {
    this.setState({firstName: e.target.value})
  }

  onChangeLastName = e => {
    this.setState({lastName: e.target.value})
  }

  onBlurFirstName = () => {
    const {firstName} = this.state
    if (firstName === '') {
      this.setState({isFirstNameError: true})
    } else {
      this.setState({isFirstNameError: false})
    }
  }

  onBlurLastName = () => {
    const {lastName} = this.state
    if (lastName === '') {
      this.setState({isLastNameError: true})
    } else {
      this.setState({isLastNameError: false})
    }
  }

  onClickResponse = () => {
    this.setState({
      firstName: '',
      lastName: '',
      isFormSubmitted: false,
    })
  }

  renderSuccesfulForm = () => (
    <div>
      <img
        alt="success"
        src="https://assets.ccbp.in/frontend/react-js/success-icon-img.png"
      />
      <p>Submitted Successfully</p>
      <button
        onClick={this.onClickResponse}
        type="submit"
        className="submit-button"
      >
        Submit another response
      </button>
    </div>
  )

  renderSubmitForm = () => {
    const {firstName, lastName, isFirstNameError, isLastNameError} = this.state
    return (
      <form className="form-container" onSubmit={this.submitForm}>
        <div className="input-container">
          <label className="input-label" htmlFor="firstName">
            FIRST NAME
          </label>
          <input
            type="text"
            id="firstName"
            className="firstname-input-filed"
            value={firstName}
            onChange={this.onChangeFirstName}
            onBlur={this.onBlurFirstName}
          />
          {isFirstNameError && <p>Required</p>}
        </div>
        <div className="input-container">
          <label className="input-label" htmlFor="lastName">
            LAST NAME
          </label>
          <input
            type="text"
            id="lastName"
            className="lastname-input-filed"
            value={lastName}
            onChange={this.onChangeLastName}
            onBlur={this.onBlurLastName}
          />
          {isLastNameError && <p>Required</p>}
        </div>

        <button type="submit" className="submit-button">
          Submit
        </button>
      </form>
    )
  }

  render() {
    const {isFormSubmitted} = this.state
    return (
      <div className="main-container">
        <h1 className="heading">Registration</h1>
        <div>
          {isFormSubmitted
            ? this.renderSuccesfulForm()
            : this.renderSubmitForm()}
        </div>
      </div>
    )
  }
}

export default RegistrationForm
