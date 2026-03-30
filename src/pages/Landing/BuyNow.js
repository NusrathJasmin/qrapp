import React, { useMemo, useState } from "react";
import element from "../../src/assets/images/svg/element.svg";
import "./buynow.css";
import { IoRemove } from "react-icons/io5";
import { IoMdAdd } from "react-icons/io";
import { FaBuilding } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SelectField from "../../components/ui/SelectField";
const planArray = [
  {
    icon: <FaBuilding />,
    main_title: "Site subscription",
    sub_title: "12 months",
    sub_description: ["Just the subscription", "No hardware provided"],
  },
];
const countryList = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "American Samoa",
  "Andorra",
  "Angola",
  "Anguilla",
  "Antarctica",
  "Antigua and Barbuda",
  "Argentina",
  "Armenia",
  "Aruba",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Bahamas (the)",
  "Bahrain",
  "Bangladesh",
  "Barbados",
  "Belarus",
  "Belgium",
  "Belize",
  "Benin",
  "Bermuda",
  "Bhutan",
  "Bolivia (Plurinational State of)",
  "Bonaire, Sint Eustatius and Saba",
  "Bosnia and Herzegovina",
  "Botswana",
  "Bouvet Island",
  "Brazil",
  "British Indian Ocean Territory (the)",
  "Brunei Darussalam",
  "Bulgaria",
  "Burkina Faso",
  "Burundi",
  "Cabo Verde",
  "Cambodia",
  "Cameroon",
  "Canada",
  "Cayman Islands (the)",
  "Central African Republic (the)",
  "Chad",
  "Chile",
  "China",
  "Christmas Island",
  "Cocos (Keeling) Islands (the)",
  "Colombia",
  "Comoros (the)",
  "Congo (the Democratic Republic of the)",
  "Congo (the)",
  "Cook Islands (the)",
  "Costa Rica",
  "Croatia",
  "Cuba",
  "Curaçao",
  "Cyprus",
  "Czechia",
  "Côte d'Ivoire",
  "Denmark",
  "Djibouti",
  "Dominica",
  "Dominican Republic (the)",
  "Ecuador",
  "Egypt",
  "El Salvador",
  "Equatorial Guinea",
  "Eritrea",
  "Estonia",
  "Eswatini",
  "Ethiopia",
  "Falkland Islands (the) [Malvinas]",
  "Faroe Islands (the)",
  "Fiji",
  "Finland",
  "France",
  "French Guiana",
  "French Polynesia",
  "French Southern Territories (the)",
  "Gabon",
  "Gambia (the)",
  "Georgia",
  "Germany",
  "Ghana",
  "Gibraltar",
  "Greece",
  "Greenland",
  "Grenada",
  "Guadeloupe",
  "Guam",
  "Guatemala",
  "Guernsey",
  "Guinea",
  "Guinea-Bissau",
  "Guyana",
  "Haiti",
  "Heard Island and McDonald Islands",
  "Holy See (the)",
  "Honduras",
  "Hong Kong",
  "Hungary",
  "Iceland",
  "India",
  "Indonesia",
  "Iran (Islamic Republic of)",
  "Iraq",
  "Ireland",
  "Isle of Man",
  "Israel",
  "Italy",
  "Jamaica",
  "Japan",
  "Jersey",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kiribati",
  "Korea (the Democratic People's Republic of)",
  "Korea (the Republic of)",
  "Kuwait",
  "Kyrgyzstan",
  "Lao People's Democratic Republic (the)",
  "Latvia",
  "Lebanon",
  "Lesotho",
  "Liberia",
  "Libya",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Macao",
  "Madagascar",
  "Malawi",
  "Malaysia",
  "Maldives",
  "Mali",
  "Malta",
  "Marshall Islands (the)",
  "Martinique",
  "Mauritania",
  "Mauritius",
  "Mayotte",
  "Mexico",
  "Micronesia (Federated States of)",
  "Moldova (the Republic of)",
  "Monaco",
  "Mongolia",
  "Montenegro",
  "Montserrat",
  "Morocco",
  "Mozambique",
  "Myanmar",
  "Namibia",
  "Nauru",
  "Nepal",
  "Netherlands (the)",
  "New Caledonia",
  "New Zealand",
  "Nicaragua",
  "Niger (the)",
  "Nigeria",
  "Niue",
  "Norfolk Island",
  "Northern Mariana Islands (the)",
  "Norway",
  "Oman",
  "Pakistan",
  "Palau",
  "Palestine, State of",
  "Panama",
  "Papua New Guinea",
  "Paraguay",
  "Peru",
  "Philippines (the)",
  "Pitcairn",
  "Poland",
  "Portugal",
  "Puerto Rico",
  "Qatar",
  "Republic of North Macedonia",
  "Romania",
  "Russian Federation (the)",
  "Rwanda",
  "Réunion",
  "Saint Barthélemy",
  "Saint Helena, Ascension and Tristan da Cunha",
  "Saint Kitts and Nevis",
  "Saint Lucia",
  "Saint Martin (French part)",
  "Saint Pierre and Miquelon",
  "Saint Vincent and the Grenadines",
  "Samoa",
  "San Marino",
  "Sao Tome and Principe",
  "Saudi Arabia",
  "Senegal",
  "Serbia",
  "Seychelles",
  "Sierra Leone",
  "Singapore",
  "Sint Maarten (Dutch part)",
  "Slovakia",
  "Slovenia",
  "Solomon Islands",
  "Somalia",
  "South Africa",
  "South Georgia and the South Sandwich Islands",
  "South Sudan",
  "Spain",
  "Sri Lanka",
  "Sudan (the)",
  "Suriname",
  "Svalbard and Jan Mayen",
  "Sweden",
  "Switzerland",
  "Syrian Arab Republic",
  "Taiwan",
  "Tajikistan",
  "Tanzania, United Republic of",
  "Thailand",
  "Timor-Leste",
  "Togo",
  "Tokelau",
  "Tonga",
  "Trinidad and Tobago",
  "Tunisia",
  "Turkey",
  "Turkmenistan",
  "Turks and Caicos Islands (the)",
  "Tuvalu",
  "Uganda",
  "Ukraine",
  "United Arab Emirates (the)",
  "United Kingdom of Great Britain and Northern Ireland (the)",
  "United States Minor Outlying Islands (the)",
  "United States of America (the)",
  "Uruguay",
  "Uzbekistan",
  "Vanuatu",
  "Venezuela (Bolivarian Republic of)",
  "Viet Nam",
  "Virgin Islands (British)",
  "Virgin Islands (U.S.)",
  "Wallis and Futuna",
  "Western Sahara",
  "Yemen",
  "Zambia",
  "Zimbabwe",
  "Åland Islands",
];
function BuyNow() {
  const [country, setCountry] = useState(countryList?.[0] || "");
  const countryOptions = useMemo(
    () => countryList.map((c) => ({ value: c, label: c })),
    []
  );
  const navigate = useNavigate();
  const [NoOfSites, setNoOfSites] = useState(1);
  const [selectedSubscription, setSelectedSubscription] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();

    const communicationDetails = {
      name: event.target.name.value,
      email: event.target.email.value,
      phone_number: event.target.phone_no.value,
      address_line1: event.target.address.value,
      address_line2: null,
      address_type: "Residential",
      city: event.target.city.value,
      country: event.target.country.value,
      postcode: event.target.zipcode.value,
      is_residential_addr_communication: true,
    };

    const dataToBeSend = {
      plan: 1,
      no_of_site: NoOfSites,
      app_value: 200,
      Invoice_value: 1000,
      tax_value: 10,
      communication_details: communicationDetails,
    };

    // fetch('http://zaair.ae:8000/public_api/purchase_details', {
    // 	method: 'POST',
    // 	body: JSON.stringify(dataToBeSend),
    // 	headers: {
    // 		'Content-Type': 'application/json',
    // 	},
    // })
    // 	.then(response => response.text())
    // 	.then(data => {
    sessionStorage.setItem("purchaseOrderData", JSON.stringify(dataToBeSend));
    localStorage.setItem("purchaseOrderData", JSON.stringify(dataToBeSend));
    window.location.href = "http://zaair.ae:3000/app";
    // })
    // .catch(err => console.log(err));
  };

  return (
    <div className="container">
      <h3 className="heading">
        <span style={{ color: "#FFCD29" }}>Buy Now</span>
      </h3>
      <h5 className="heading" style={{ marginTop: "20px" }}>
        Total number of sites
      </h5>
      <div className="site-add-container">
        <button
          className="icon-button"
          disabled={NoOfSites === 1}
          onClick={(e) => setNoOfSites((prevState) => prevState - 1)}
        >
          <IoRemove className="icon" />
        </button>
        <div className="input-container">
          <input
            type="number"
            className="centered-input"
            value={NoOfSites}
            onKeyDown={(evt) =>
              ["e", "E", "+", "-", "0"].includes(evt.key) &&
              evt.preventDefault()
            }
            onBlur={() => {
              NoOfSites === "" && setNoOfSites(1);
            }}
            onChange={(e) => setNoOfSites(e.target.value)}
          />
        </div>
        <button
          className="icon-button"
          onClick={(e) => setNoOfSites((prevState) => prevState + 1)}
        >
          <IoMdAdd className="icon" />
        </button>
      </div>
      <h5
        className="heading"
        style={{ marginTop: "40px", marginBottom: "40px" }}
      >
        Package type
      </h5>

      {/* //plan details cards */}
      {planArray.map((data, index) => (
        <div
          className={`plan_card ${
            index === selectedSubscription ? "active" : ""
          }`}
          key={index}
          onClick={() => setSelectedSubscription(index)}
        >
          <h4 className="card_main_title">{data.main_title}</h4>
          <h6 className="card_main_title" style={{ marginTop: "20px" }}>
            {data.sub_title}
          </h6>

          <div style={{ marginTop: "20px" }}>
            <ul>
              {data.sub_description?.map((data, index) => (
                <li key={index}>{data}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}

      {/* Buyer Details */}
      <form onSubmit={handleSubmit}>
        <h5
          className="heading"
          style={{ marginTop: "40px", marginBottom: "30px" }}
        >
          Your details
        </h5>

        <div className="detail_container">
          <div className="input_container">
            <label htmlFor="name" className="input_label">
              Your name*
            </label>
            <input
              className="input_style"
              type="text"
              style={{ width: "100%" }}
              id="name"
              required
            />
          </div>
          <div className="input_container">
            <label htmlFor="email" className="input_label">
              Your email*
            </label>
            <input
              className="input_style"
              type="text"
              style={{ width: "100%" }}
              id="email"
              required
            />
          </div>
          <div className="input_container">
            <label className="input_label" htmlFor="phone_no">
              Your phone number
            </label>
            <input
              className="input_style"
              type="number"
              style={{ width: "100%" }}
              id="phone_no"
            />
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <div className="input_container">
              <label className="input_label" htmlFor="address">
                Address line 1*
              </label>
              <input
                className="input_style"
                type="text"
                style={{ width: "100%" }}
                id="address"
              />
            </div>
            <div className="input_container">
              <label className="input_label" htmlFor="zipcode">
                Postcode/Zip*
              </label>
              <input
                className="input_style"
                type="number"
                style={{ width: "100%" }}
                id="zipcode"
              />
            </div>
          </div>
          {/* <div style={{display:'flex',gap:'10px'}}>
                <div className='input_container' >
                    <label className='input_label'>Address line 2</label>
                    <input className='input_style' type='number' style={{width:'100%'}} />
                </div>
                <div className='input_container' >
                    <label className='input_label'>Country*</label>
                    <input className='input_style' type='number' style={{width:'100%'}} />
                </div>
                </div> */}
          <div style={{ display: "flex", gap: "10px" }}>
            <div className="input_container">
              <label className="input_label" htmlFor="city">
                City*
              </label>
              <input
                className="input_style"
                type="text"
                style={{ width: "100%" }}
                id="city"
              />
            </div>
            <div className="input_container">
              <label className="input_label" htmlFor="country">
                Country*
              </label>
              <div style={{ width: "100%" }}>
                <SelectField
                  value={country}
                  onChange={(v) => setCountry(v)}
                  options={countryOptions}
                  buttonClassName="h-11 text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <h5
            className="heading"
            style={{ marginTop: "40px", marginBottom: "30px" }}
          >
            Order Summary
          </h5>
        </div>
        <div className="button_container">
          <button className="buy_button">Buy now</button>
        </div>
      </form>
    </div>
  );
}

export default BuyNow;
