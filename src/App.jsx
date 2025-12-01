import React from 'react';
import './App.css';

function App() {
    const [nameValue, setNameValue] = React.useState('');
    const [ageValue, setAgeValue] = React.useState('');
    const [messageValue, setMessageValue] = React.useState('');
    const [signUpNewsletter, toggleSignUpNewsletter] = React.useState(false)

    function handleSubmit(event) {
        return console.log('Verstuurd!');

        event.preventDefault();
    }

    return (
        <>
            <div>
                Maak hier jouw formulier!
            </div>
            <section>
                Je gegevens

                <form onSubmit={handleSubmit}>
                    <label htmlFor="name">
                        Naam:
                        <input
                            type="text"
                            id="form-name"
                            name="name"
                            placeholder="Vul je naam in"
                            value={nameValue}
                            onChange={(e) => setNameValue(e.target.value)}
                        />
                    </label>
                    <label htmlFor="age">
                        Leeftijd:
                        <input
                            type="text"
                            id="form-age"
                            name="age"
                            placeholder="Vul je leeftijd in"
                            value={ageValue}
                            onChange={(e) => setAgeValue(e.target.value)}
                        />
                    </label>

                    <label
                        htmlFor="remarks">
                        Opmerkingen:
                        <textarea
                            id="message-field"
                            name="message"
                            placeholder="Wat vond je van het recept?"
                            rows="5"
                            cols="50"
                            value={messageValue}
                            onChange={(e) => setMessageValue(e.target.value)}
                        >
                        </textarea>
                    </label>
                    <label htmlFor="sign-up">
                        <input
                            type="checkbox"
                            id="check-newsletter"
                            name="newsletter"
                            checked={signUpNewsletter}
                            onChange={() => toggleSignUpNewsletter(!signUpNewsletter)}
                        />
                        Ik schrijf me in voor de nieuwsbrief
                    </label>
                    <button type="submit">
                        Versturen
                    </button>
                </form>
            </section>
        </>
    );
}

export default App;
