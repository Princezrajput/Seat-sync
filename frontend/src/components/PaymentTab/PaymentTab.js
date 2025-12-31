import React from "react";

// --- START: Inlined Utility Functions ---
// These functions handle credit card input formatting, replacing external libraries.
const formatCreditCardNumber = (value) => {
  // Retains only digits
  const clearValue = value.replace(/\D/g, "");
  // Adds a space every four digits
  const formattedValue = clearValue.match(/.{1,4}/g)?.join(" ") || clearValue;
  return formattedValue.substring(0, 19);
};
const formatExpirationDate = (value) => {
  const clearValue = value.replace(/\D/g, "");
  if (clearValue.length >= 2) {
    return `${clearValue.substring(0, 2)}/${clearValue.substring(2, 4)}`;
  }
  return clearValue;
};
const formatCVC = (value) => value.replace(/\D/g, "").substring(0, 4);

// --- END: Inlined Utility Functions ---

// --- START: Inlined Card Visual Component (Replaces react-credit-cards) ---
const CardVisual = ({ number, name, expiry, cvc, focused }) => {
  const cardStyle = {
    backgroundColor: "#333",
    color: "white",
    borderRadius: "12px",
    padding: "20px",
    width: "300px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    marginBottom: "20px",
    transition: "transform 0.5s ease",
    transform: focused === "cvc" ? "rotateY(180deg)" : "rotateY(0deg)", // Flip effect for CVC
    perspective: "1000px",
    margin: "0 auto",
  };
  const focusedStyle = {
    border: "2px solid gold",
    borderRadius: "5px",
    padding: "2px",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  };

  return (
    <div style={cardStyle}>
      {/* Card Front */}
      <div
        style={{
          backfaceVisibility: "hidden",
          display: focused === "cvc" ? "none" : "block",
        }}
      >
        <p
          style={{
            fontSize: "18px",
            marginBottom: "15px",
            letterSpacing: "2px",
          }}
        >
          {formatCreditCardNumber(number) || "#### #### #### ####"}
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "14px",
          }}
        >
          <div style={focused === "name" ? focusedStyle : {}}>
            <small style={{ display: "block", opacity: 0.7 }}>
              Card Holder
            </small>
            <p style={{ marginTop: "4px", textTransform: "uppercase" }}>
              {name || "CARD HOLDER NAME"}
            </p>
          </div>
          <div style={focused === "expiry" ? focusedStyle : {}}>
            <small style={{ display: "block", opacity: 0.7 }}>Expires</small>
            <p style={{ marginTop: "4px" }}>{expiry || "MM/YY"}</p>
          </div>
        </div>
      </div>

      {/* Card Back (for CVC focus) */}
      <div
        style={{
          transform: "rotateY(180deg)",
          backfaceVisibility: "hidden",
          display: focused !== "cvc" ? "none" : "block",
        }}
      >
        <div
          style={{
            height: "30px",
            backgroundColor: "black",
            margin: "15px -20px 25px -20px",
          }}
        ></div>
        <div
          style={{
            padding: "10px",
            backgroundColor: "white",
            color: "black",
            borderRadius: "4px",
            textAlign: "right",
          }}
        >
          <small style={{ float: "left", fontWeight: "bold" }}>CVC</small>
          <p style={{ letterSpacing: "3px", fontWeight: "bold" }}>
            {cvc || "***"}
          </p>
        </div>
      </div>
    </div>
  );
};

// --- END: Inlined Card Visual Component ---

export default class PaymentTab extends React.Component {
  state = {
    number: "",
    name: "",
    expiry: "",
    cvc: "",
    issuer: "",
    focused: "",
    formData: "",
    token: null,
    userEmail: "Guest",
  };

  componentDidMount() {
    const tok = sessionStorage.getItem("authToken");

    // FIX: Check if token exists before trying to process it (prevents InvalidTokenError)
    if (tok) {
      try {
        let decodedData = null;
        try {
          // Attempt to parse token as JSON
          decodedData = JSON.parse(tok);
        } catch {
          // Fallback for non-JSON or raw token
          decodedData = { user: { email: tok } };
        }

        const user = decodedData.user || decodedData;
        this.setState({
          token: user,
          userEmail: user.email || "Authenticated User",
        });
      } catch (e) {
        console.error("Error processing token in PaymentTab:", e);
        sessionStorage.removeItem("authToken");
      }
    } else {
      console.log("Auth token not found in session storage. User is Guest.");
    }
  }

  handleCallback = (issuer, isValid) => {
    // Placeholder for removed external library function
  };

  handleInputFocus = ({ target }) => {
    this.setState({
      focused: target.name,
    });
  };

  handleInputChange = ({ target }) => {
    // Apply formatting utils to inputs
    if (target.name === "number") {
      target.value = formatCreditCardNumber(target.value);
    } else if (target.name === "expiry") {
      target.value = formatExpirationDate(target.value);
    } else if (target.name === "cvc") {
      target.value = formatCVC(target.value);
    }

    this.setState({
      [target.name]: target.value,
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically process the payment submission
    this.form.reset();
  };

  moveToTicketPage = (e) => {
    e.preventDefault();
    // Save token data before navigating
    localStorage.setItem("paymentData", JSON.stringify(this.state.token));
    // window.location.href = '/getTicket'
    console.log("Payment successful, redirecting to /getTicket (simulated)");
  };

  // FIX: Ensures null return outside of successful block (fixes render issue)
  renderNamesOfPassenger = () => {
    let passArray = localStorage.getItem("nameData");
    if (passArray) {
      try {
        let nameArray = JSON.parse(passArray);
        return nameArray.map((name, idx) => {
          return (
            <p key={idx} style={{ marginBottom: "5px" }}>
              {" "}
              {name}{" "}
            </p>
          );
        });
      } catch (e) {
        console.error("Error parsing name data:", e);
        return null;
      }
    }
    return null;
  };

  // FIX: Ensures null return outside of successful block (fixes render issue)
  renderSeatNumbers = () => {
    let seatArray = localStorage.getItem("reservedSeats");
    if (seatArray) {
      try {
        let seaArr = JSON.parse(seatArray);
        return seaArr.map((seat, idx) => {
          return (
            <p key={idx} style={{ marginBottom: "5px" }}>
              {" "}
              {seat}{" "}
            </p>
          );
        });
      } catch (e) {
        console.error("Error parsing seat data:", e);
        return null;
      }
    }
    return null;
  };

  // FIX: Returns a data object for total calculation, eliminating JSX confusion in render.
  getSumTotal = () => {
    let count = 0;
    const tax = 150;
    let seatArray = localStorage.getItem("reservedSeats");
    if (seatArray) {
      try {
        let seaArr = JSON.parse(seatArray);
        count = seaArr.length;
        const seatPrice = 1000 * count;
        const total = seatPrice + tax;

        return {
          seatPrice: seatPrice,
          tax: tax,
          total: total,
        };
      } catch (e) {
        console.error("Error calculating total sum:", e);
        return null;
      }
    }
    return null;
  };

  render() {
    const { name, number, expiry, cvc, focused, issuer, userEmail } =
      this.state;

    // Safely calculate total details
    const totalDetails = this.getSumTotal();

    // Helper function for safe display of numbers
    const displayValue = (value) =>
      value !== null && value !== undefined ? value : "N/A";

    // --- Inline Styling (Tailwind-like structure for responsiveness) ---
    const mainContainerStyle = {
      fontFamily: "Inter, sans-serif",
      maxWidth: "1200px",
      margin: "40px auto",
      padding: "20px",
      borderRadius: "15px",
      backgroundColor: "#f7f7f7",
      boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
    };

    const rowStyle = {
      display: "flex",
      gap: "30px",
      flexWrap: "wrap",
      justifyContent: "center",
    };

    const cardStyle = {
      flex: "1 1 350px",
      minWidth: "300px",
      padding: "25px",
      backgroundColor: "#ffffff",
      borderRadius: "10px",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
    };

    const summaryStyle = {
      flex: "1 1 350px",
      minWidth: "300px",
      padding: "25px",
      backgroundColor: "#e6f0ff",
      borderRadius: "10px",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
    };

    const formControlStyle = {
      width: "100%",
      padding: "10px",
      margin: "8px 0",
      borderRadius: "5px",
      border: "1px solid #ccc",
      boxSizing: "border-box",
    };

    const buttonStyle = {
      padding: "12px 25px",
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      marginTop: "20px",
      fontSize: "16px",
      fontWeight: "600",
      transition: "background-color 0.3s ease",
      boxShadow: "0 4px 6px rgba(0, 123, 255, 0.3)",
    };

    const detailsRowStyle = {
      display: "flex",
      justifyContent: "space-between",
      padding: "8px 0",
      borderBottom: "1px dotted #ccc",
      alignItems: "center",
    };
    // --- End Styling ---

    return (
      <div style={mainContainerStyle}>
        <h2
          style={{
            textAlign: "center",
            color: "#007bff",
            marginBottom: "30px",
            borderBottom: "3px solid #007bff",
          }}
        >
          Payment & Booking Summary
        </h2>
        <div style={rowStyle}>
          {/* Column 1: Payment Form */}
          <div style={cardStyle}>
            <h4 style={{ marginBottom: "20px" }}>Enter Credit Card Details</h4>
            <CardVisual
              number={number}
              name={name}
              expiry={expiry}
              cvc={cvc}
              focused={focused}
            />
            <form
              ref={(c) => (this.form = c)}
              onSubmit={this.handleSubmit}
              style={{ marginTop: "20px" }}
            >
              <div className="form-group">
                <input
                  type="tel"
                  name="number"
                  style={formControlStyle}
                  placeholder="Card Number"
                  pattern="[\d| ]{16,22}"
                  required
                  onChange={this.handleInputChange}
                  onFocus={this.handleInputFocus}
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  style={formControlStyle}
                  placeholder="Card Holder Name"
                  required
                  onChange={this.handleInputChange}
                  onFocus={this.handleInputFocus}
                />
              </div>
              <div style={{ display: "flex", gap: "15px" }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <input
                    type="tel"
                    name="expiry"
                    style={formControlStyle}
                    placeholder="Valid Thru (MM/YY)"
                    pattern="\d\d/\d\d"
                    required
                    onChange={this.handleInputChange}
                    onFocus={this.handleInputFocus}
                  />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <input
                    type="tel"
                    name="cvc"
                    style={formControlStyle}
                    placeholder="CVC"
                    pattern="\d{3,4}"
                    required
                    onChange={this.handleInputChange}
                    onFocus={this.handleInputFocus}
                  />
                </div>
              </div>
              <input type="hidden" name="issuer" value={issuer} />
              <div style={{ textAlign: "center" }}>
                <button
                  onClick={(e) => this.moveToTicketPage(e)}
                  style={buttonStyle}
                  type="submit"
                >
                  PAY ₹{displayValue(totalDetails ? totalDetails.total : "0")}
                </button>
              </div>
            </form>
          </div>

          {/* Column 2: Booking Details */}
          <div style={summaryStyle}>
            <h3 style={{ marginBottom: "20px", color: "#0056b3" }}>
              Unique Travels
            </h3>
            <p
              style={{
                fontWeight: "bold",
                borderBottom: "2px solid #007bff",
                paddingBottom: "5px",
                marginBottom: "15px",
              }}
            >
              BOOKING DETAILS
            </p>

            {/* User and Route Info */}
            <div style={detailsRowStyle}>
              <p className="hdng" style={{ fontWeight: "bold" }}>
                Username
              </p>
              <p className="usrName">{userEmail}</p>
            </div>
            <div style={detailsRowStyle}>
              <p className="hdng" style={{ fontWeight: "bold" }}>
                Date
              </p>
              <p className="usrName">{localStorage.getItem("date") || "N/A"}</p>
            </div>
            <div style={detailsRowStyle}>
              <p className="hdng" style={{ fontWeight: "bold" }}>
                From
              </p>
              <p className="usrName">
                {localStorage.getItem("start") || "N/A"}
              </p>
            </div>
            <div style={detailsRowStyle}>
              <p className="hdng" style={{ fontWeight: "bold" }}>
                To
              </p>
              <p className="usrName">
                {localStorage.getItem("destination") || "N/A"}
              </p>
            </div>

            {/* Passenger and Seat Info */}
            <div
              style={{
                marginTop: "20px",
                borderTop: "1px solid #ccc",
                paddingTop: "10px",
              }}
            >
              <p style={{ fontWeight: "bold", marginBottom: "5px" }}>
                Passengers & Seats
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "20px",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <p style={{ fontWeight: "600", textDecoration: "underline" }}>
                    Name(s):
                  </p>
                  {this.renderNamesOfPassenger()}
                </div>
                <div>
                  <p style={{ fontWeight: "600", textDecoration: "underline" }}>
                    Seat(s):
                  </p>
                  {this.renderSeatNumbers()}
                </div>
              </div>
            </div>

            {/* Summary Total */}
            <div
              style={{
                marginTop: "25px",
                borderTop: "2px solid #007bff",
                paddingTop: "15px",
              }}
            >
              <div style={detailsRowStyle}>
                <p className="hdng">Ticket Price (₹1000/seat)</p>
                <p>
                  ₹{displayValue(totalDetails ? totalDetails.seatPrice : null)}
                </p>
              </div>
              <div style={detailsRowStyle}>
                <p className="hdng">Convenience Fee (Tax)</p>
                <p>+₹{displayValue(totalDetails ? totalDetails.tax : null)}</p>
              </div>
              <div
                style={{
                  ...detailsRowStyle,
                  fontWeight: "bold",
                  fontSize: "1.2em",
                  borderTop: "2px solid #007bff",
                  paddingTop: "10px",
                }}
              >
                <p className="hdng">GRAND TOTAL</p>
                <p style={{ color: "#d9534f" }}>
                  ₹{displayValue(totalDetails ? totalDetails.total : null)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
