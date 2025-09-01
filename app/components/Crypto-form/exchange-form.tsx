"use client";
import { CiSearch } from "react-icons/ci";
import React, { useEffect, useRef, useState } from "react";
import { Dropdown } from "react-bootstrap";
import style from "./ExchangeForm.module.css";
import FileUploader from "../fileUploader/FileUploader";
import { useRouter } from "next/navigation";

import { useSession } from "next-auth/react";
import Link from "next/link";
import getUserData from "@/actions/getUserData";
import createNewExchange from "@/actions/exchange/createExchangeData";
import toast from "react-hot-toast";

export default function ExchangeForm2({
  cryptoTags,
  hasingAlgo,
  data,
  formId,
}: {
  cryptoTags: any;
  hasingAlgo: any;
  data: any;
  formId: any;
}) {
  console.log(formId, "the form id");

  const session = useSession();
  const [userData, setUserData] = useState({});

  useEffect(() => {
    const response = getUserData(session.data?.user?.email);
    setUserData(response);
    // console.log(response, "this is response");
  }, [session]);

  const router = useRouter();
  const [selected_tags, set_Selected_tags] = useState<any>([""]);
  const [selected_features, set_selected_features] = useState<any>([""]);
  const tags = cryptoTags;
  const featuresList = hasingAlgo;
  // ['Features (e.g OTC/Derivatives)', 'Java', 'ReactJS', 'Spring Boot'];
  const formRef: any = useRef();

  const handleSubmit = async () => {
    const formData = new FormData(formRef.current);
    formData.append("trading_incentives", "");
    formData.append("id", formId);
    
    formData.append("status", "PENDING");
    
    console.log(formData, "this is the form data!")

    const response = await createNewExchange( formData );
    if (response.status == 200) {
      router.push("/formsuccess");
    }
    else {
      toast.error("some problem in sending the form!")
      console.log("errorin sending data",response,"status:",response.status);
    }
  };
  const toggleTags = (option: any) => {
    if (selected_tags.includes(option)) {
      set_Selected_tags(selected_tags.filter((item: any) => item !== option));
    } else {
      set_Selected_tags([...selected_tags, option]);
    }
  };
  const toggleFeatures = (option: any) => {
    if (selected_features.includes(option)) {
      set_selected_features(selected_features.filter((item: any) => item !== option));
    } else {
      set_selected_features([...selected_features, option]);
    }
  };

  const UrlValidation = (defaultValue: string) => {
    return (
      defaultValue.startsWith("https://") || defaultValue.startsWith("http://")
    );
  };

  const [validationStatus, setValidationStatus] = useState({});

  // Handler for input change
  const handleInputChange = (e: any) => {
    const { name, defaultValue } = e.target;
    const isValid = UrlValidation(defaultValue);
    setValidationStatus((prevStatus) => ({
      ...prevStatus,
      [name]: isValid,
    }));
  };
  const handleFormcancel = () => {
    router.push("/");
  }
  return (
    <>
      {session.status == "authenticated" ? (
        <div className={`${style.form} `}>
          <form ref={formRef} action={handleSubmit}>
            <div className={style.ExchangeHead}>
              <div>CrypyoCoin Bazar &gt; Submit a request</div>
              <span>Submit a request</span>

              <div className={style.SearchBox}>
                <CiSearch />
                <input type="text" placeholder="search" />
              </div>
            </div>
            <div className="form-group mb-3 mb-lg-5">
              <div className={style.Instruction}>
                <p>
                  Please review all the options and select the CORRECT form to
                  enusre that your request gets routed to the correct team.
                  Please submit well-structured, actionable, and comple
                  information.
                </p>
                <div>
                  <select
                    name="add_cryptoasset"
                    className={`${style.SearchBox} form-control form-select`}
                    aria-label="Example select with button addon"
                  >
                    <option defaultValue={data?.add_cryptoasset}>
                      2 - [New Listing] Add exchange
                    </option>
                    {/* <option defaultValue={1}>2 - [New Listing] Add exchange</option>
                                <option defaultValue={2}>3 - [Existing Cryptoasset & Exchange] Add market/pair </option>
                                <option defaultValue={2}>4 - [Existing Cryptoasset] Update verified supply figures</option>
                                <option defaultValue={2}>5 - [Existing Cryptoasset] Coin/Token Swap</option>
                                <option defaultValue={2}>6 - [Existing Exchange] Update info (e.g. Fiat on-ramp, Rebrand, API update)</option>
                                <option defaultValue={2}>7 - [Existing Cryptoasset] Update info (e.g. Rebrand, URL update, Tagging)</option>
                                <option defaultValue={2}>8 - [Self-reporting Dashboard] Cryptoassets/KOLs/Organizations (official representatives only)</option>
                                <option defaultValue={2}>9 - [Self-reporting Dashboard] Exchanges (official representatives only)</option> */}
                  </select>
                </div>
                <div>
                  <input
                    defaultValue={data?.user_email_address}
                    name="user_email_address"
                    className={`form-control`}
                    type="text"
                    placeholder="Your email address"
                    required
                  />
                </div>
                <div>
                  <input
                    defaultValue={data?.subject_field}
                    name="subject_field"
                    className={`form-control`}
                    type="text"
                    placeholder="Subject Feild (Please adhere to the format)"
                    required
                  />
                </div>
                <div className={`${style.exIns}`}>
                  <p>
                    Please refer to this format as an example. [Project's full
                    name] - [Symbol] - [Request, e.g. Add Market, Add
                    cryptoasset/exchange, Update cryptoasset/exchange, update
                    supply]
                  </p>
                </div>
              </div>
            </div>

            <div className={`form-check ${style.checkBox}`}>
              <label className="form-check-label">Terms and Conditions</label>
              <div>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="flexCheckDefault"
                  required
                />
                <div className={style.exIns}>
                  <p>
                    I acknowledge that CryptoCoinsBazar reserves the right, in
                    their sole discretion, to determine the suitability of my
                    request for the site. In the event that CoinMarketCap
                    rejects my request, I acknowledge that CoinMarketCap is not
                    obligated to inform me or provide any reasons for such
                    refusal. I declare that the information provided on the form
                    is accurate and complete to the best of my knowledge and
                    that failure to fulfill these requirements may render my
                    request inadmissible. I declare that I have read,
                    understood, and fully agree to the terms and conditions
                    stipulated at https://coinmarketcap.com/methodology/
                  </p>
                </div>
              </div>
            </div>

            <div className="form-group mb-3 mb-lg-5">
              <div className={`${style.textBox}`}>
                <textarea
                  defaultValue={data?.relationship_with_project}
                  name="relationship_with_project"
                  rows={5}
                  className="form-control"
                  placeholder="Relationship with the Project*"
                  required
                  maxLength={255}
                ></textarea>
                <div className={style.exIns}>
                  <p>
                    Please describe your relationship with the project (e.g. CEO, founder, employee community member and exchange)
                  </p>
                </div>
              </div>
              <div className={style.Instruction}>
                <label htmlFor="">Launch Date (Exchange)</label>
                <div>
                  <input
                    defaultValue={data?.launch_date}
                    name="launch_date"
                    className={`form-control`}
                    type={"date"}
                    required
                  />
                </div>
                <div>
                  <input
                    defaultValue={data?.projectlaunch_dat_name}
                    name="project_name"
                    className={`form-control`}
                    type="text"
                    placeholder="Project Name"
                    required
                  />
                  <div className={style.exIns}>
                    <p>
                      Please provide the FULL name of the project (e.g. Bitcoin,
                      Ethereum, Ripple, Holochain, Binance, Bittrex).
                    </p>
                  </div>
                </div>
                <div>
                  <input
                    defaultValue={data?.previous_names}
                    name="previous_names"
                    className={`form-control`}
                    type="text"
                    placeholder="Previous Names/Aliases (Type 'NA' if not applicable)"
                    maxLength={100}
                  />
                </div>
                <div>
                  <input
                    defaultValue={data?.other_exchanches_affiliation}
                    name="other_exchanches_affiliation"
                    className={`form-control`}
                    type="text"
                    placeholder="Affiliation with other exchanges (Type 'NA' if not applicable)"
                    maxLength={100}
                  />
                </div>
                {/* <div className={style.Instruction}>
                  <label htmlFor="">Cryptoasset Tags - Sector/Categories</label>

                  <Dropdown>
                    <Dropdown.Toggle
                      variant="success"
                      id="dropdown-basic"
                      className={`form-control ${style.dropDown}`}
                    >
                      {selected_tags.join(" ")}
                    </Dropdown.Toggle>
                    <Dropdown.Menu
                      className={`form-control ${style.dropOptions}`}
                    >
                      {tags.map((defaultValue: any, index: number) => (
                        <Dropdown.Item
                          key={defaultValue?.id}
                          onClick={() => toggleTags(defaultValue?.tags)}
                          active={selected_tags.includes(defaultValue?.tags)}
                          aria-required
                        >
                          {defaultValue?.tags}
                        </Dropdown.Item>
                      ))}
                    </Dropdown.Menu>
                  </Dropdown>
                  <div className={style.exIns}>
                    <p>you may select more than one categories</p>
                  </div>
                </div> */}
                <div className={`${style.textBox}`}>
                  <textarea
                    defaultValue={data?.shared_liquidity}
                    rows={5}
                    name="shared_liquidity"
                    className={`form-control`}
                    placeholder="Shared liquidity pool/order books with other exchanges (Type 'NA' if not applicable)"
                    maxLength={100}
                  />
                  <div className={style.exIns}>
                    <p>
                      Where possible, substantiate your points with evidence
                      from credible, independently verifiable sources.
                    </p>
                  </div>
                </div>
                <div className={`${style.textBox}`}>
                  <textarea
                    defaultValue={data?.project_description}
                    name="project_description"
                    rows={5}
                    className="form-control"
                    placeholder="Project Description (Exchanges)*"
                    required
                    maxLength={255}
                  ></textarea>
                  <div className={style.exIns}>
                    <p>
                      Our data shows that our users spend more time on pages
                      that use descriptions that adhere to this template:
                      https://tinyurl.com/yy2mw9v7. Recommended word count: 450
                      - 600 words. Minimize the use of hyperbole, superlatives,
                      and redundant statements (e.g. leading, amazing, best,
                      first of its kind, state of the art, decentralized
                      blockchain). It should not read like a sales pitch. Sample
                      1: https://coinmarketcap.com/exchanges/luno/. Sample 2:
                      https://coinmarketcap.com/exchanges/liquid/. Launched on
                      [dd/mm/yyyy], ___ is a (de)centralized exchange based in
                      [office address/country]. It supports __ fiat pairs/fiat
                      deposits/fiat
                      withdrawals/derivatives/futures/options/lending/OTC/IEOs.
                      It is licensed by [regulator, e.g. FINMA].
                    </p>
                  </div>
                </div>
                <div className={`${style.textBox}`}>
                  <textarea
                    defaultValue={data?.Media_coverage}
                    name="Media_coverage"
                    className={`form-control`}
                    rows={5}
                    placeholder="Media Coverage/Awards."
                    maxLength={255}
                  />
                  <div className={style.exIns}>
                    <p>Provide valid URL(s) to articles/references.</p>
                  </div>
                </div>

                <div className={`${style.textBox}`}>
                  <input
                    defaultValue={data?.unique_features}
                    name="unique_features"
                    className={`form-control`}
                    type="text"
                    required
                    placeholder="Unique Features*"
                    maxLength={255}
                  />
                  <div className={style.exIns}>
                    <p>
                      Explain how your project differentiates itself from
                      alternatives and the status quo. Quantify and qualify your
                      points with concrete and specific examples. Where
                      possible, substantiate your points with evidence from
                      credible, independently verifiable sources.
                    </p>
                  </div>
                </div>

                {/* <div className={style.Instruction}>
                  <label htmlFor="">
                    Hashing/Consensus Algorithm(optional)
                  </label>

                  <Dropdown>
                    <Dropdown.Toggle
                      variant="success"
                      id="dropdown-basic"
                      className={`form-control ${style.dropDown}`}
                    >
                      {selected_algo.join(" ")}
                    </Dropdown.Toggle>
                    <Dropdown.Menu
                      className={`form-control ${style.dropOptions}`}
                    >
                      {algo.map((defaultValue: any, index: number) => (
                        <Dropdown.Item
                          key={index}
                          onClick={() => toggleAlgo(defaultValue?.algoname)}
                          active={selected_algo.includes(defaultValue?.algoname)}
                        >
                          {defaultValue?.algoname}
                        </Dropdown.Item>
                      ))}
                    </Dropdown.Menu>
                  </Dropdown>
                  <div className={style.exIns}>
                    <p>you may select more than one categories</p>
                  </div>
                </div> */}

                <div className={`${style.textBox}`}>
                  <input
                    defaultValue={data?.API_documentation}
                    name="API_documentation"
                    className="form-control"
                    placeholder="API documentation*"
                    required
                  ></input>
                  <div className={style.exIns}>
                    <p>Provide a valid URL.</p>
                  </div>
                </div>

                <div className={`${style.textBox}`}>
                  <input
                    defaultValue={data?.factory_contract}
                    name="factory_contract"
                    className={`form-control `}
                    placeholder="Factory Contract (For DEXes)"
                    maxLength={255}
                  ></input>
                  <div className={style.exIns}>
                    <p>
                      See this example of a factory contract -{" "}
                      <a href="https://docs.beamswap.io/contracts/beamswap-contracts">
                        https://docs.beamswap.io/contracts/beamswap-contracts
                      </a>
                    </p>
                  </div>
                </div>
                <div className={`form-check ${style.checkBox}`}>
                  <label className="form-check-label">Chain integration*</label>
                  <div>
                    <input
                      name="chain_integration"
                      className="form-check-input"
                      type="checkbox"
                      id="flexCheckDefault"
                      required
                    />
                    <div className={style.exIns}>
                      <p>
                        [For DEXes only] If the blockchain network that hosts
                        the DEX is not in the 'Network' column of our Dexscan
                        page (https://tinyurl.com/2c5zx238), please apply for a
                        chain integration here as well
                        (https://tinyurl.com/3w39ytss).
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                    <label>Platform of Contract Address 1*</label>
                    <select
                      name="platform_of_contract_address1"
                      className="form-select"
                      aria-label="Default select example"
                      defaultValue={data?.platform_of_contract_address1}
                      required
                    >

                      <option selected>0-Not applicable</option>
                      <option value="1-Ethereum">1-Ethereum</option>
                      <option value="2-Tron10">2-Tron10</option>
                      <option value="3-EOS">3-EOS</option>
                    </select>
                    <p>Select '-' if the platform is not in the dropdown</p>
                </div>
                <div className={`${style.textBox}`}>
                  <textarea
                    defaultValue={data?.API_endpoints}
                    name="API_endpoints"
                    rows={5}
                    className="form-control"
                    placeholder="Five (5) API Endpoint URLs*"
                    required
                  ></textarea>
                  <div className={style.exIns}>
                    <p>
                    Provide valid URL(s). Please separate each endpoint URL with a comma. Congruence of your endpoints with our 5 ideal samples will expedite the integration process (IF we decide to move forward with integration). (Please see: https://tinyurl.com/y2hj58pd)
                    </p>
                  </div>
                </div>

                <div>
                  <input
                    defaultValue={data?.trading_pairs}
                    name="trading_pairs"
                    className={`form-control`}
                    type="text"
                    placeholder="Trading Pairs"
                    maxLength={255}
                  />
                  <div className={style.exIns}>
                    <p>
                    Indicate the total number of trading pairs on your exchanges (e.g. 50 pairs in total as of [date]). Insert a sample list of URLs that link directly to the specific market(s)/pair(s). For example, https://www.binance.com/en/trade/pro/BTC_USDT INSTEAD of www.binance.com
                    </p>
                  </div>
                </div>

                <div className={`${style.textBox}`}>
                  <textarea
                    defaultValue={data?.trading_vol_OR_liquidity}
                    name="trading_vol_OR_liquidity"
                    className={`form-control`}
                    rows={5}
                    placeholder="Trading Volume/liquidity*"
                    maxLength={255}
                  />
                  <div className={style.exIns}>
                    <p>
                    If possible, explain whether you have any measures to prove that the volume is real.
                    </p>
                  </div>
                </div>

                <div className={`${style.textBox}`}>
                  <textarea
                    defaultValue={data?.traction}
                    name="traction"
                    className={`form-control`}
                    rows={5}
                    placeholder="Traction/Adoption/Partnerships/MVPs/Apps*"
                  />
                  <div className={style.exIns}>
                    <p>
                    This can take the form of user growth, partnerships, enterprise/consumer adoption, and roadmap progress. Quantify and qualify your points with concrete and specific examples. Where possible, provide evidence/links for verification.
                    </p>
                  </div>
                </div>
                <div className={`${style.textBox}`}>
                  <textarea
                    defaultValue={data?.community_engangement}
                    name="community_engangement"
                    rows={5}
                    className="form-control"
                    placeholder="Community Engagement*"
                    maxLength={255}
                    required
                  ></textarea>
                  <div className={style.exIns}>
                    <p>
                        Total size of community across ALL channels and initiatives to drive engagement.
                    </p>
                  </div>
                </div>
                <div>
                  <input
                    defaultValue={data?.investors}
                    name="investors"
                    className={`form-control`}
                    type="text"
                    placeholder="Team/Backers/Investors*"
                    required
                    maxLength={500}
                  />
                  <div className={style.exIns}>
                    <p>
                    Provide a list of key employees, investors, and advisors. Describe their core competencies and past experience/achievements, and explain their involvement in your project. Where possible, provide evidence/links for verification.
                    </p>
                  </div>
                </div>
              </div>

              <div className={style.Instruction}>
                <div>
                  <div className={style.SearchBox}>
                    <input
                      defaultValue={data?.regulation_OR_licence}
                      className={` form-control form-select`}
                      name="regulation_OR_licence"
                      placeholder="Regulation/Licence (If any)"
                      maxLength={255}
                    />
                  </div>

                  <div>
                    <input
                      defaultValue={data?.Terms_of_service_url}
                      name="Terms_of_service_url"
                      className={`form-control`}
                      type="text"
                      placeholder="Terms of Service URL"
                      maxLength={255}
                    />
                    <div className={style.exIns}>
                      <p>
                        Insert a valid URL. The Terms of Service URL usually shows the legal domicile of the exchange.
                      </p>
                    </div>
                  </div>
                  <div className={`${style.textBox}`}>
                    <textarea
                      defaultValue={data?.geographical_focus}
                      name="geographical_focus"
                      className={`form-control`}
                      maxLength={255}
                      rows={5}
                      placeholder="Geographical focus*"
                      required
                    />
                    <div className={style.exIns}>
                      <p>
                      Please provide a geographical breakdown of your existing (or targeted) user base (e.g. Japan, Korea). Where possible, provide evidence/links for verification.
                      </p>
                    </div>
                  </div>

                  <div className={style.textBox}>
                    <textarea
                      defaultValue={data?.office_location}
                      name="office_location"
                      className={`form-control`}
                      rows={5}
                      placeholder="Office Location(s)/Address(es)"
                    />
                    <div className={style.exIns}>
                      <p>
                      Where possible, provide evidence/links for verification.
                      </p>
                    </div>
                  </div>

                  <div className={`${style.textBox}`}>
                    <textarea
                      defaultValue={data?.country}
                      name="country"
                      rows={5}
                      className="form-control"
                      placeholder="Country of Origin (where majority of team is located)*"
                      required
                      maxLength={255}
                    ></textarea>
                    <div className={style.exIns}>
                      <p>
                      Please indicate the country where the majority of your team is located. If applicable, please provide a list of countries and indicate the location of your headquarters.
                      </p>
                    </div>
                  </div>

                  <div className={style.textBox}>
                    <textarea
                      defaultValue={data?.fiat_deposits}
                      name="fiat_deposits"
                      className={`form-control`}
                      rows={5}
                      required
                      placeholder="Fiat Deposits (please specify the fiat pairs; Stablecoins [e.g. USDT] are NOT classified as fiat)*"
                    />
                    <div className={style.exIns}>
                      <p>Where possible, provide evidence/links for verification.</p>
                    </div>
                  </div>
                  <div className={style.textBox}>
                    <textarea
                      defaultValue={data?.fiat_widthdraws}
                      name="fiat_widthdraws"
                      className={`form-control`}
                      rows={5}
                      required
                      placeholder="Fiat Withdrawals (please specify the fiat pairs; Stablecoins [e.g. USDT] are NOT classified as fiat)*"
                    />
                    <div className={style.exIns}>
                      <p>Where possible, provide evidence/links for verification.</p>
                    </div>
                  </div>
                  <div className={style.textBox}>
                    <textarea
                      defaultValue={data?.cybersecurity_measures}
                      name="cybersecurity_measures"
                      className={`form-control`}
                      rows={5}
                      required
                      placeholder="Cybersecurity Measures*"
                    />
                    <div className={style.exIns}>
                      <p>Examples include penetration testing frequency and security audits. Where possible, provide evidence/links for verification. Enter 'NA' if this is not applicable.</p>
                    </div>
                  </div>

                  <div>
                    <input
                      defaultValue={data?.Features}
                      name="Features"
                      className={`form-control`}
                      type="text"
                      placeholder="Features (e.g. OTC/Derivatives)*"
                    />
                    <div className={style.exIns}>
                      <p>You may select more than 1 option.</p>
                    </div>
                  </div>

                  
                  <div className={style.Instruction}>
                    <label htmlFor="">
                      Features (e.g. OTC/Derivatives)*
                    </label>

                    <Dropdown autoClose={false}>
                      <Dropdown.Toggle
                        variant="primary"
                        id="dropdown-autoclose-false"
                        className={`form-control ${style.dropDown}`}
                        name="Features"
                      >
                        {selected_features.join(" ")}
                      </Dropdown.Toggle>
                      <Dropdown.Menu
                        className={`form-control ${style.dropOptions}`}
                      >
                        {featuresList.map((defaultValue: any, index: number) => (
                          <Dropdown.Item
                            className="text-black"
                            key={index}
                            onClick={() => toggleFeatures(defaultValue?.algoname)}
                            active={selected_features.includes(defaultValue?.algoname)}
                          >
                            {defaultValue?.algoname}
                          </Dropdown.Item>
                        ))}
                      </Dropdown.Menu>
                    </Dropdown>
                    <div className={style.exIns}>
                      <p>you may select more than one categories</p>
                    </div>
                  </div>

                  <div>
                    <label>KYC*</label>
                    <select
                      data-placeholder="-"
                      name="KYC"
                      className="form-select"
                      defaultValue={data?.KYC}
                      required
                    >
                      <option selected>-</option>
                      <option value="None">None</option>
                      <option value="Optional / Tiered">Optional / Tiered</option>
                      <option value="Mandatory">Mandatory</option>
                    </select>
                  </div>
                  
                  <div className={`${style.textBox}`}>
                    <label htmlFor="trading_incentives">Trading Incentives*</label>
                    <Dropdown autoClose={false}>
                        <Dropdown.Toggle
                          variant="primary"
                          id="dropdown-autoclose-false"
                          className={`form-control ${style.dropDown}`}
                          name="trading_incentives"
                        >
                          {selected_features.join(" ")}
                        </Dropdown.Toggle>
                        <Dropdown.Menu
                          className={`form-control ${style.dropOptions}`}
                        >
                          {featuresList.map((defaultValue: any, index: number) => (
                            <Dropdown.Item
                              className="text-black"
                              key={index}
                              onClick={() => toggleFeatures(defaultValue?.algoname)}
                              active={selected_features.includes(defaultValue?.algoname)}
                            >
                              {defaultValue?.algoname}
                            </Dropdown.Item>
                          ))}
                        </Dropdown.Menu>
                    </Dropdown>
                  </div>

                  

                  <div>
                    <input
                      defaultValue={data?.website_url}
                      name="website_url"
                      className={`form-control`}
                      type="text"
                      placeholder="Website URL (Ability to view ALL market pairs and order books without the need to log-in)*"
                      required
                      maxLength={255}
                    />
                    <div className={style.exIns}>
                      <p>
                        Please note that this domain will be used for web traffic tracking purposes. There is data validation for this field. Kindly ensure that your URL conforms to the following format: https://www.website.com. If you still have issues, feel free to insert a placeholder link. You can then add the real URL in the comment/proof section in the last field of this form.
                      </p>
                    </div>
                  </div>

                  <div>
                    <input
                      defaultValue={data?.logo_links}
                      name="logo_link"
                      className={`form-control`}
                      type="text"
                      placeholder="Link to Logo*"
                      required
                      maxLength={255}
                    />
                    <div className={style.exIns}>
                      <p>3 conditions MUST be met: (1) Transparent background; (2) Square (200x200); unequal dimensions will be rejected! (3) PNG format. See https://onlinepngtools.com/create-transparent-png and https://www.photoresizer.com/. If possible, it is recommended that you provide logo URLs ending with .png so that our system can extract the logo directly.
                      </p>
                    </div>
                  </div>

                  <div className={style.textBox}>
                    <textarea
                      defaultValue={data?.trading_fee_structure}
                      name="trading_fee_structure"
                      rows={5}
                      required
                      className={`form-control`}
                      placeholder="Trading Fee Structure*"
                    />
                    <div className={style.exIns}>
                      <p>Provide a valid URL. Example: https://www.kucoin.com/news/en-fee</p>
                    </div>
                  </div>

                  <div className={style.textBox}>
                    <textarea
                      defaultValue={data?.deposit_or_withdrawal_fee}
                      name="deposit_or_withdrawal_fee"
                      className={`form-control`}
                      required
                      rows={5}
                      maxLength={255}
                      placeholder="Deposit/Withdrawal Fee Structure*)"
                    />
                    <div className={style.exIns}>
                      <p>
                        Please provide a valid URL. Example: https://www.kucoin.com/news/en-fee
                      </p>
                    </div>
                  </div>
                  <div>
                    <input
                      defaultValue={data?.system_status_url}
                      name="system_status_url"
                      className={`form-control`}
                      type="text"
                      maxLength={255}
                      placeholder="System status URL that shows all coin listings/details (e.g. full name, logo, project URL)"
                      required
                    />
                    <div className={style.exIns}>
                      <p>
                        Please see https://www.buyucoin.com/status.
                      </p>
                    </div>
                  </div>

                  <div className={`${style.textBox}`}>
                    <textarea
                      defaultValue={data?.proof_of_reserves}
                      name="proof_of_reserves"
                      rows={5}
                      className="form-control"
                      placeholder="Proof of Reserves & Liabilities"
                    ></textarea>
                    <div className={style.exIns}>
                      <p>
                      Please populate Annex J (https://tinyurl.com/2py8u859). Enter 'NA' if this not applicable or if you are unable to provide the addresses.
                      </p>
                    </div>
                  </div>

                  <div>
                    <input
                      defaultValue={data?.email}
                      name="email"
                      className={`form-control`}
                      type="text"
                      placeholder="Email*"
                      required
                    />
                  </div>
                  <div>
                    <input
                      defaultValue={data?.twitter}
                      name="twitter"
                      className={`form-control`}
                      type="text"
                      placeholder="Twitter*"
                      required
                    />
                    <div className={style.exIns}>
                      <p>There is data validation for this field. Kindly ensure that your URL conforms to the following format. https://twitter.com/bitcoin</p>
                    </div>
                  </div>

                  <div className={`${style.textBox}`}>
                    <input
                      defaultValue={data?.chat1}
                      name="chat1"
                      type="text"
                      className="form-control"
                      placeholder="Chat 1 (e.g. Discord, Telegram, Slack, Weibo).*"
                      required
                    />
                    <div className={style.exIns}>
                      <p>
                        Insert valid URL(s). If there is more than 1 URL, please
                        separate each entry with a comma.
                      </p>
                    </div>
                  </div>

                  <div>
                    <input
                      defaultValue={data?.chat2}
                      name="chat2"
                      className={`form-control`}
                      type="text"
                      placeholder="Chat(s) 2, 3, 4, 5 (e.g. Discord, Telegram, Slack, Weibo)."
                    />  
                    <div className={style.exIns}>
                      <p>Insert valid URL(s). If there is more than 1 URL, please separate each entry with a comma.</p>
                    </div>
                  </div>
                  <div>
                    <input
                      defaultValue={data?.mobile_app_url}
                      name="mobile_app_url"
                      className={`form-control`}
                      type="text"
                      placeholder="Mobile App 1 (e.g. Google Play store, iTunes store)"
                    />
                    <div className={style.exIns}>
                      <p>Insert a valid URL.</p>
                    </div>
                  </div>
                  <div className={style.textBox}>
                    <textarea
                      defaultValue={data?.mobile_app_url2}
                      name="mobile_app_url2"
                      className={`form-control`}
                      rows={5}
                      placeholder="Mobile App(s) 2, 3, 4, 5 (e.g. Google Play store, iTunes store)"
                    />
                    <div className={style.exIns}>
                      <p>Insert valid URL(s). If there is more than 1 URL, please separate each entry with a comma.</p>
                    </div>
                  </div>
                  <div>
                    <input
                      defaultValue={data?.message_board1}
                      name="message_board1"
                      className={`form-control`}
                      type="text"
                      placeholder="Message Board 1 (e.g. Blog/Medium)"
                      onFocus={(e) => (e.target.type = "date")}
                      onBlur={(e) => (e.target.type = "text")}
                    />
                    <p className="ms-2">Insert a valid URL.</p>
                  </div>
                  <div className={style.textBox}>
                    <textarea
                      defaultValue={data?.message_board2}
                      name="message_board2"
                      className={`form-control`}
                      rows={5}
                      placeholder="Message Board(s) 2, 3, 4, 5 (e.g. Blog/Medium)"
                    />
                    <p className="ms-5">Insert valid URL(s). If there is more than 1 URL, please separate each entry with a comma.
                    </p>
                  </div>
                  <div>
                    <input
                      defaultValue={data?.linkedin}
                      name="linkedin"
                      className={`form-control`}
                      type="text"
                      placeholder="LinkedIn"
                    />
                    <div className={style.exIns}>
                      <p>Insert a valid URL.</p>
                    </div>
                  </div>
                  
                  

                  

                  <div>
                    <label htmlFor="dofollow_linkbacks">
                      [Optional] Are you willing to provide (dofollow) linkbacks
                      to CBC?
                    </label>
                    <select
                      defaultValue={data?.dofollow_linkbacks}
                      name="dofollow_linkbacks"
                      className={`${style.SearchBox} form-control form-select`}
                      aria-label="Example select with button addon"
                    >
                      <option defaultValue="None">None</option>
                      <option defaultValue="YES">YES</option>
                      <option defaultValue="NO">NO</option>
                    </select>
                    <div className={style.exIns}>
                      <p>
                        8 out of 10 applicants are willing to do so. Please see:
                        https://gyazo.com/d76a8f1d7293bf9155b57d617c9b6efc. To
                        understand what 'dofollow' means, please see:
                        https://blog.alexa.com/dofollow-vs-nofollow-links/
                      </p>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="integrate_bot">
                      [OPTIONAL] Are you willing to integrate the
                      Cryptocoinsbazar bot
                      (https://t.me/CryptoCoinsBazarBotPrice) into your official
                      group/s?
                    </label>
                    <select
                      defaultValue={data?.integrate_bot}
                      name="integrate_bot"
                      className={`${style.SearchBox} form-control form-select`}
                      aria-label="Example select with button addon"
                    >
                      <option defaultValue="None">None</option>
                      <option defaultValue="YES">YES</option>
                      <option defaultValue="NO">NO</option>
                    </select>
                    <div className={style.exIns}>
                      <p>
                        8 out of 10 applicants are willing to do so. Please see:
                        https://docs.google.com/presentation/d/18rJnnx6Fyg8rAcUI1-TBd2_XKLiXi4tOYawF6tk4cyw/edit#slide=id.g1445d2b115a_10_0
                      </p>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="cmc_priority">
                    CMC Priority (CMCP)*
                    </label>
                    <select
                      defaultValue={data?.cmc_priority}
                      name="cmc_priority"
                      className={`${style.SearchBox} form-control form-select`}
                      aria-label="Example select with button addon"
                    >
                      <option defaultValue="None">None</option>
                      <option defaultValue="YES">YES</option>
                      <option defaultValue="NO">NO</option>
                    </select>
                    <div className={style.exIns}>
                      <p>
                      Due to high volume, it could take up to several months for requests to be processed. Are you interested in using CMC Priority (CMCP) to fast-track your request?
                      </p>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="invoice_details_email">
                    [CMCP invoice details] Email
                    </label>
                    <input
                      defaultValue={data?.invoice_details_email}
                      name="invoice_details_email"
                      type="text"
                      className={`${style.SearchBox} form-control form-select`}
                      placeholder="Enter invoice email"
                    />
                   
                    <div className={style.exIns}>
                      <p>
                      Enter NA if you are not interested in purchasing the CMCP service. This will be used for the CMCP invoice should you decide to use the service.
                      </p>
                    </div>
                  </div>

                  
                  <div className={`${style.textBox}`}>
                    <textarea
                      defaultValue={data?.invoice_details_state}
                      name="invoice_details_state"
                      rows={5}
                      className="form-control"
                      placeholder="[CMCP invoice details] Country/State"
                    ></textarea>
                    <div className={style.exIns}>
                      <p>
                      Enter NA if you are not interested in purchasing the CMCP service. This will be used for the CMCP invoice should you decide to use the service.
                      </p>
                    </div>
                  </div>

                  <div className={`${style.textBox}`}>
                    <textarea
                      defaultValue={data?.supporting_docs}
                      name="supporting_docs"
                      rows={5}
                      className="form-control"
                      placeholder="Proof/Supporting evidence/documents*"
                      required
                    ></textarea>
                    <div className={style.exIns}>
                      <p>
                      Provide proof (e.g. imgur, gyazo) that the request is authentic (e.g. info is reflected on website, announcement thread, twitter page, etc.). Please ensure that the requested updates match what is found on the project’s website/social media accounts. If the request entails changing the project’s website, please explain why the team is unable to get the original URL to redirect to the new website. Type 'NA' if not applicable.
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className={style.checkBox}>
                      <label>Attachments (optional)</label>
                    </div>
                    <FileUploader />
                  </div>
                </div>

                <div className="d-flex gap-3">
                  <button className={style.submitForm} type="submit">
                    Submit
                  </button>
                  <button className={style.submitForm} type="button" onClick={handleFormcancel}>
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      ) : (
        <div className={style.container}>
          <h2 className={style.heading}>Access Restricted</h2>
          <p className={style.message}>
            Please{" "}
            <Link
              href={"#"}
              className={`${style.headerBtn} btn theme-btn`}
              data-bs-toggle="modal"
              data-bs-target="#LoginSignUp"
            >
              <span>Login</span>
            </Link>{" "}
            to access and fill out the form.
          </p>
        </div>
      )}
    </>
  );
}
