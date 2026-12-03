### Issue ||	Likely Cause ||	Fix
Button listener runs twice ||	Listener added repeatedly without cleanup	|| Add in connectedCallback() and remove in disconnectedCallback()
Property data does not render	|| Setter stores data but does not call render	|| Call render() after setting user
Event does not reach page listener ||	Event does not bubble or cross shadow boundary	|| Use bubbles: true and composed: true
State and CSS disagree ||	Attribute and internal state are updated separately	|| Centralize updates in one state method