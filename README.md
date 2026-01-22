1.How did event.preventDefault() help in handling form submission?
event.preventDefault() prevents the browser’s default form submission behavior. without the function the form submits and the page reloads automatically and it causes the validation messages to disappear.

2.What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?
HTML5 validation uses built-in attributes like required or type for simple, automatic browser checks. JavaScript validation allows custom rules, real-time checks, and complex logic (like password matching). Using both ensures basic safety with HTML5 and flexible, user-friendly validation with JavaScript.

3.Explain how you used localStorage to persist and retrieve the username. What are the limitations of localStorage for storing sensitive data?
I used localStorage to save the username so it persists across page reloads. On form submission, I stored the value with localstorage.setitem().  On the page reload I used localStorage.getItem() to retrieve it.
Data is stored in plain text,It is not encrypted, accessible to anyone with access to the browser.Als it doest not expire, because of these localStorage should never be used for passwords and sensitive informations.

4.Describe a challenge you faced in implementing the real-time validation and how you solved it.
I used the blur event for most fields to validate after the user finishes typing, and for confirm password, I used the input event to check in real-time against the password field. This ensured accurate, timely error messages.

5.How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?. 
I ensured custom error messages were user-friendly by writing clear, specific text that tells the user exactly what’s wrong, and displayed them only after user interaction. Errors were shown next to the relevant fields and cleared immediately once the input became valid, providing timely and helpful feedback.