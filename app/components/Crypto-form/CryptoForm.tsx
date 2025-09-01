"use client";
import { CiSearch } from "react-icons/ci";
import { dropdown, Select, SelectItem } from "@nextui-org/react";
import React, { useEffect, useRef, useState } from "react";
import { Dropdown } from "react-bootstrap";
import style from "./ExchangeForm.module.css";
import FileUploader from "../fileUploader/FileUploader";

import { sendData } from "@/actions/sendFormdata";
import { useRouter } from "next/navigation";

import { useSession } from "next-auth/react";
import Link from 'next/link'
import getUserData from "@/actions/getUserData";

export default function ExchangeForm({cryptoTags, hasingAlgo, data, formId}: {cryptoTags: any; hasingAlgo: any; data:any; formId:any}) {
  console.log(formId, "the form id");
  
  const session = useSession();
  const [userData, setUserData] = useState({});

  useEffect(()=>{
    const response = getUserData(session.data?.user?.email);
    setUserData(response);
    // console.log(response, "this is response");
  }, [session])





  const router = useRouter();
  const [selected_tags, set_Selected_tags] = useState<any>([""]);
  const [selected_algo, set_selected_algo] = useState<any>([""]);
  const tags = cryptoTags;
  const algo = hasingAlgo;
  // ['Features (e.g OTC/Derivatives)', 'Java', 'ReactJS', 'Spring Boot'];
  const formRef: any = useRef();
  








  const handleSubmit = async () => {
    const formData = new FormData(formRef.current);
    // formData.append("id", formId)
    formData.append("user_id", session.data?.user?.email?session.data?.user?.email:"")
    formData.append("status", "PENDING");
    formData.append("image", session.data?.user?.image?session.data?.user?.image:"");
    
    
    
    const response = await sendData({ formData });
    if (response.status == 200) {
      router.push("/formsuccess");
    } 
    // else {
    //   console.log("errorin sending data",response.message,"status:",response.status);
    // }
  };
  const toggleTags = (option: any) => {
    if (selected_tags.includes(option)) {
      set_Selected_tags(selected_tags.filter((item: any) => item !== option));
    } else {
      set_Selected_tags([...selected_tags, option]);
    }
  };
  const toggleAlgo = (option: any) => {
    if (selected_algo.includes(option)) {
      set_selected_algo(selected_algo.filter((item: any) => item !== option));
    } else {
      set_selected_algo([...selected_algo, option]);
    }
  };

  const UrlValidation = (defaultValue: string) => {
    return defaultValue.startsWith("https://") || defaultValue.startsWith("http://");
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
  return (
    <>
      {session.status == "authenticated" ? (
        <div className={`${style.form} `}>
          <form ref={formRef} action={handleSubmit}>
          <input name="id" value={data?.id} hidden/>
            <div className={style.ExchangeHead}>
            <div>CrypyoCoin Bazar &gt; Submit a request</div>
              <span>Submit a request</span>

              {/* search box in form */}
              {/* <div className={style.SearchBox}>
                <CiSearch />
                <input type="text" placeholder="search" />
              </div> */}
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
                    <option defaultValue={data?.add_cryptoasset}>1 - [New Listing] Add cryptoasset</option>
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
                    defaultValue={data?.email}
                    name="email"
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
                    name] - [Symbol] - [Request, e.g Add Market, Add
                    cryptoasset/exchnage, Update cryptoasset/exchange,update
                    supply]
                  </p>
                </div>
              </div>
            </div>

            <div className="from-group mb-3 mb-lg-5">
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
                    I acknowledge that CryptoCoin Bazar reserves the right, in
                    their sole discretion, to determine the suitability of my
                    request for the site. In the event that CryptoCoin Barzar is
                    not obligated to inform me or provide any reasons for such
                    refusal. I declare that the information provided on the form
                    is accurate and complete to the best of my knowledge and
                    that faluire to fulfill these requirements may render my
                    request inadmissible. I declare that I have read,
                    understood, and fully agree to the terms and conditions
                    stipulated.
                  </p>
                </div>
              </div>
            </div>
            </div>
            <div className="from-group mb-3 mb-lg-5">
            <div className={`form-check ${style.checkBox}`}>
              <label className="form-check-label" htmlFor="flexCheckDefault">
                Marketing consent
              </label>
              <div>
                <input

                  className="form-check-input"
                  type="checkbox"
                  defaultValue=""
                  id="flexCheckDefault"
                  required
                />
                <div className={style.exIns}>
                  <p>
                    I agree to receiving marketing related communications from
                    cryptoCoinsBazar's team, including updates, news, events,
                    features and promotional emails regarding CryptoCoinsBazar's
                    products.
                  </p>
                </div>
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
                  placeholder="Relationship with the Project"
                  required
                ></textarea>
                <div className={style.exIns}>
                  <p>
                    Please describe your relationship with the project (e.g.
                    CEO, founder, employee community member and exchange)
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
                    type={data?.launch_date?"text":"date"}
                    required
                  />
                </div>
                <div>
                  <input
                    defaultValue={data?.project_name}
                    name="project_name"
                    className={`form-control`}
                    type="text"
                    placeholder="Project Name"
                    required
                  />
                  <div className={style.exIns}>
                    <p>
                      Please provide FULL name of the project (e.g. Bitcoin,
                      Ethereum, Ripple, Holochain, Binance, Bitterex).
                    </p>
                  </div>
                </div>
                <div>
                  <input
                    defaultValue={data?.project_symbol}
                    name="project_symbol"
                    className={`form-control`}
                    type="text"
                    placeholder="Project Ticker/Symbol (Do not put a $ sign if there is none in the ticker)"
                    required
                  />
                  <div className={style.exIns}>
                    <p>(e.g. BTC, ETH, XRP, HOT)</p>
                  </div>
                </div>
                <div className={style.Instruction}>
                  <label htmlFor="">Cryptoasset Tags - Sector/Categories</label>

                  <Dropdown>
                    <Dropdown.Toggle
                      variant="primary"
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
                </div>
                <div>
                  <input
                    defaultValue={data?.description}
                    name="description"
                    className={`form-control`}
                    type="text"
                    placeholder="One-liner description"
                    required
                  />
                  <div className={style.exIns}>
                    <p>
                      Provide a snappy and concise tagline for the project. E,g,
                      KAVA - A Cross-Chain Platform for Decentralized Finance.
                      Band Protocol - Secure and scalable decentralized oracle
                      for Web3.0. See more examples here:
                      https://research.binance.com/
                    </p>
                  </div>
                </div>
                <div className={`${style.textBox}`}>
                  <textarea
                    defaultValue={data?.detailed_description}
                    name="detailed_description"
                    rows={5}
                    className="form-control"
                    placeholder="Detailed Project Description (Cryptoasset)"
                    required
                  ></textarea>
                  <div className={style.exIns}>
                    <p>
                      Our data shows that our users spend more time on pages
                      that use descriptions that adhere to this template:
                      https://tinyurl.com/yy2mw9v7. Recommended word count: 450
                      - 600 words. Provide a detailed description of your
                      project, which may be used on the asset page
                      (https://Cryptocoinsbazar.com/currencies/cardano/),
                      Minimize the use of hyperbole, superlatives, and redundant
                      statements (e.g. leading, amazing, best, first of its
                      kind, state of the art, decentralized blockchain). It
                      should not read like a sales pitch. Focus on factual
                      statements about your project. Write in third-person. Be
                      concise - avoid redundant statements. (e.g. decentralized
                      blockchain). For example, Launched in [dd/mm/yyyy] by a
                      team based in [country], [project] is a smart contract
                      platform that enables developers to build decentralized
                      applications. See
                      https://Cryptocoinsbazar.com/currencies/cardano/.
                    </p>
                  </div>
                </div>
                <div>
                  <input
                    defaultValue={data?.platform}
                    name="platform"
                    className={`form-control`}
                    type="text"
                    placeholder="Platform (e.g. EOS, NEO, Ethereum, proprietary blockchain)."
                    required
                  />
                  <div className={style.exIns}>
                    <p>
                      Please specify all token platforms that the asset is
                      currently on. For example, CHZ has ERC20 and BEP20 tokens
                      and is therefore on the Ethereum and Binance blockchains.
                    </p>
                  </div>
                </div>

                <div>
                  <input
                    defaultValue={data?.chain_fork}
                    name="chain_fork"
                    className={`form-control`}
                    type="text"
                    placeholder="Chain Fork(optional)"
                  />
                  <div className={style.exIns}>
                    <p>
                      Specify the chain/asset that the was project forked from
                      (e.g. Bitcoin Cash was forked from Bitcoin and had the
                      same blocks/history prior to the fork). Not to be confused
                      with project forks. For example, Litecoin was forked from
                      the Bitcoin source code, but it does not share the same
                      block history. As such, Litecoin is NOT a chain fork of
                      Bitcoin. Where possible, provide evidence/links for
                      verification.
                    </p>
                  </div>
                </div>

                <div className={style.Instruction}>
                  <label htmlFor="">
                    Hashing/Consensus Algorithm(optional)
                  </label>

                  <Dropdown>
                    <Dropdown.Toggle
                      variant="primary"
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
                </div>

                <div className={`${style.textBox}`}>
                  <textarea
                    defaultValue={data?.investors}
                    name="investors"
                    rows={5}
                    className="form-control"
                    placeholder="Team/Backers/Investors"
                  ></textarea>
                  <div className={style.exIns}>
                    <p>
                      Provide a list of key employees, investors, and advisors.
                      Describe their core competencies and past
                      experience/achievements, and explain their involvement in
                      your project. Where possible, provide evidence/links for
                      verification.
                    </p>
                  </div>
                </div>

                <div className={`${style.textBox}`}>
                  <textarea
                    defaultValue={data?.media_coverage}
                    name="media_coverage"
                    rows={5}
                    className={`form-control `}
                    placeholder="Media Coverage/Awards(optional)"
                  ></textarea>
                  <div className={style.exIns}>
                    <p>Provide valid URL(s) to articles/references.</p>
                  </div>
                </div>
                <div className={`${style.textBox}`}>
                  <textarea
                    defaultValue={data?.traction}
                    name="traction"
                    rows={5}
                    className="form-control"
                    placeholder="Traction/Adoption/Partnerships/MVPs/Apps"
                    required
                  ></textarea>
                  <div className={style.exIns}>
                    <p>
                      This can take the form of user growth, partnerships,
                      enterprise/consumer adoption, and roadmap progress.
                      Quantify and qualify your points with concrete and
                      specific examples. Where possible, provide evidence/links
                      for verification.
                    </p>
                  </div>
                </div>
                <div className={`${style.textBox}`}>
                  <textarea
                    defaultValue={data?.country_origin}
                    name="country_origin"
                    rows={5}
                    className="form-control"
                    placeholder="Country of Origin (where majority of team is located)"
                    required
                  ></textarea>
                  <div className={style.exIns}>
                    <p>
                      Please indicate the country where the majority of your
                      team is located. If applicable, please provide a list of
                      countries and indicate the location of your headquarters.
                    </p>
                  </div>
                </div>

                <div>
                  <input
                    defaultValue={data?.logo_link}
                    name="logo_link"
                    className={`form-control`}
                    type="text"
                    placeholder="Link to Logo"
                    required
                  />
                  <div className={style.exIns}>
                    <p>
                      3 conditions MUST be met: (1) Transparent background; (2)
                      Square (200x200); unequal dimensions will be rejected! (3)
                      PNG format. See
                      https://onlinepngtools.com/create-transparent-png and
                      https://www.photoresizer.com/. If possible, it is
                      recommended that you provide logo URLs ending with .png so
                      that our system can extract the logo directly.
                    </p>
                  </div>
                </div>

                <div>
                  <input
                    defaultValue={data?.website1}
                    name="website1"
                    className={`form-control`}
                    type="text"
                    placeholder="Website 1"
                  />
                  <div className={style.exIns}>
                    <p>
                      There is data validation for this field. Kindly ensure
                      that your URL conforms to the following format:
                      https://www.website.com. If you still have issues, feel
                      free to insert a placeholder link. You can then add the
                      real URL in the comment/proof section in the last field of
                      this form.
                    </p>
                  </div>
                </div>

                <div>
                  <input
                    defaultValue={data?.website2}
                    name="website2"
                    className={`form-control`}
                    type="text"
                    placeholder="Website 2 (Optional)(optional)"
                  />
                  <div className={style.exIns}>
                    <p>
                      There is data validation for this field. Kindly ensure
                      that your URL conforms to the following format:
                      https://www.website.com. We recommend adding your dexscan
                      URL for this field (e.g.
                      https://Cryptocoinsbazar.com/dexscan/ethereum/0xa43fe16908251ee70ef74718545e4fe6c5ccec9f/)
                      If you still have issues, feel free to insert a
                      placeholder link. You can then add the real URL in the
                      comment/proof section in the last field of this form.
                    </p>
                  </div>
                </div>
                <div className={`${style.textBox}`}>
                  <textarea
                    defaultValue={data?.annex_a}
                    name="annex_a"
                    rows={5}
                    className="form-control"
                    placeholder="Annex A - Rich List & Reserve Addresses (Mandatory for Circulating Supply/Ranking)(optional)"
                  ></textarea>
                  <div className={style.exIns}>
                    <p>
                      Paste the URL of your completed Annex A Google Sheet here.
                      Please refer to the instructions in Cell A1 of this link
                      and ensure that your submission is in the CORRECT format:
                      https://docs.google.com/spreadsheets/d/1ON2o9fZtdj6aa_uaT7ALtGx1VxFnIDUi8-uS-fWji0o/copy#gid=1181839735
                    </p>
                  </div>
                </div>
                <div>
                  <input
                    defaultValue={data?.emission}
                    name="emission"
                    className={`form-control`}
                    type="text"
                    placeholder="Emission/release schedule(optional)"
                  />
                  <div className={style.exIns}>
                    <p>
                      Shows the emission/release schedule of the asset over
                      time. Use this template (Annex M) -
                      https://docs.google.com/spreadsheets/d/1ON2o9fZtdj6aa_uaT7ALtGx1VxFnIDUi8-uS-fWji0o/edit?gid=609936952#gid=609936952.
                    </p>
                  </div>
                </div>
              </div>

              <div className={style.Instruction}>
                <div>
                  <label htmlFor="">Platform of Contract Address 1</label>
                  <div className={style.SearchBox}>
                    <select
                      defaultValue={data?.platform_of_contract_address1}
                      className={` form-control form-select`}
                      name="platform_of_contract_address1"
                      aria-label="Example select with button addon"
                      
                    >
                      {/* <option defaultValue={0}>INR</option> */}
                      <option defaultValue={0}>0-[Not Appplicable]</option>
                      <option defaultValue={"1-ETH"}>1-ETH</option>
                      <option defaultValue={"1-TRX"}>1-TRX</option>
                      <option defaultValue={"1-BTC"}>2-BTC</option>
                    </select>
                  </div>
                  <div className={style.exIns}>
                    <p>Select '-' if the Platform is not in the drop down</p>
                  </div>

                  <div>
                    <input
                      defaultValue={data?.contract_address1}
                      name="contract_address1"
                      className={`form-control`}
                      type="text"
                      placeholder="Contract Address 1"
                      required
                    />
                    <div className={style.exIns}>
                      <p>
                        For MOVE contracts (e.g. APTOS, SUI), pls follow this
                        format:
                        0xebbf537bc3686be32fe22b498b42715641bbb209267be72236a352e0444cc5df::sui_pepe::SUI_PEPE.
                        Input 'NA' if there is no contract yet (for untracked
                        listings).
                      </p>
                    </div>
                  </div>
                  <div>
                    <input
                      defaultValue={data?.number_of_decimals}
                      name="number_of_decimals"
                      className={`form-control`}
                      type="number"
                      placeholder="Number of Decimals (Contract Address 1)(optional)"
                    />
                    <div className={style.exIns}>
                      <p>
                        This is usually found on the explorer page of the asset.
                        See example -
                        https://gyazo.com/7e2b24ca517cd90fd3a36f83d7c0a88f
                      </p>
                    </div>
                  </div>

                  <div>
                    <input
                      defaultValue={data?.block_explorer}
                      name="block_explorer"
                      className={`form-control`}
                      type="text"
                      placeholder="Block Explorer 1(optional)"
                    />
                    <div className={style.exIns}>
                      <p>
                        Insert a valid URL with the CONTRACT ADDRESS, e.g.
                        https://etherscan.io/token/0x2260fac5e5542a773aa44fbcfedf7c193bc2c599.
                        This is a mandatory field for projects that are already
                        trading on an exchange.
                      </p>
                    </div>
                  </div>

                  <div className={`${style.textBox}`}>
                    <textarea
                      defaultValue={data?.block_explorers}
                      name="block_explorers"
                      rows={5}
                      className="form-control"
                      placeholder="Block Explorer(s) 2, 3, 4, 5 (e.g. Etherscan, Ethplorer)(optional)"
                    ></textarea>
                    <div className={style.exIns}>
                      <p>
                        Insert a valid URL with the CONTRACT ADDRESS, e.g.
                        https://etherscan.io/token/0x2260fac5e5542a773aa44fbcfedf7c193bc2c599.
                        If there is more than 1 explorer URL, please separate
                        each entry with a comma. For example,
                        https://etherscan.io/token/0x2260fac5e5542a773aa44fbcfedf7c193bc2c599,
                        https://ethplorer.io/address/0x2260fac5e5542a773aa44fbcfedf7c193bc2c599,
                        https://bscscan.com/token/0xe9e7cea3dedca5984780bafc599bd69add087d56,
                        https://polygonscan.com/token/0xa1428174f516f527fafdd146b883bb4428682737
                      </p>
                    </div>
                  </div>

                  <div>
                    <input
                      defaultValue={data?.source_code}
                      name="source_code"
                      className={`form-control`}
                      type="text"
                      placeholder="Source Code (e.g. Github, Gitter)(optional)"
                    />
                    <div className={style.exIns}>
                      <p>Insert a valid URL</p>
                    </div>
                  </div>
                  <div>
                    <input
                      defaultValue={data?.whitepaper}
                      name="whitepaper"
                      className={`form-control`}
                      type="text"
                      placeholder="Whitepaper / Technical Documentation(optional)"
                    />
                    <div className={style.exIns}>
                      <p>Insert a valid URL</p>
                    </div>
                  </div>
                  <div>
                    <input
                      defaultValue={data?.announcement}
                      name="announcement"
                      className={`form-control`}
                      type="text"
                      placeholder="Announcement (e.g. Bitcointalk)(optional)"
                    />
                    <div className={style.exIns}>
                      <p>Insert a valid URL</p>
                    </div>
                  </div>

                  <div>
                    <input
                      defaultValue={data?.message_board1}
                      name="message_board1"
                      className={`form-control`}
                      type="text"
                      placeholder="Message Board 1 (e.g. Blog/Medium)(optional)"
                    />
                    <div className={style.exIns}>
                      <p>Insert a valid URL</p>
                    </div>
                  </div>

                  <div className={`${style.textBox}`}>
                    <textarea
                      defaultValue={data?.message_boards}
                      name="message_boards"
                      rows={5}
                      className="form-control"
                      placeholder="Message Board(s) 2, 3, 4, 5 (e.g. Blog/Medium)(optional)"
                    ></textarea>
                    <div className={style.exIns}>
                      <p>
                        Insert valid URL(s). If there is more than 1 URL, please
                        separate each entry with a comma.
                      </p>
                    </div>
                  </div>

                  <div>
                    <input
                      defaultValue={data?.twitter}
                      name="twitter"
                      className={`form-control`}
                      type="text"
                      placeholder="Twitter"
                      required
                    />
                    <div className={style.exIns}>
                      <p>
                        There is data validation for this field. Kindly ensure
                        that your URL conforms to the following format.
                        https://twitter.com/bitcoin
                      </p>
                    </div>
                  </div>

                  <div>
                    <input
                      defaultValue={data?.reddit}
                      name="reddit"
                      className={`form-control`}
                      type="text"
                      placeholder="Reddit (optional)"
                    />
                    <div className={style.exIns}>
                      <p>Insert a valid URL for a subreddit.</p>
                    </div>
                  </div>

                  <div>
                    <input
                      defaultValue={data?.facebook}
                      name="facebook"
                      className={`form-control`}
                      type="text"
                      placeholder="Facebook(optional)"
                    />
                    <div className={style.exIns}>
                      <p>Insert a valid URL</p>
                    </div>
                  </div>

                  <div>
                    <input
                      defaultValue={data?.video_channel}
                      name="video_channel"
                      className={`form-control`}
                      type="text"
                      placeholder="Video Channel (e.g. YouTube)(optional)"
                    />
                    <div className={style.exIns}>
                      <p>Insert a valid URL.</p>
                    </div>
                  </div>
                  <div>
                    <input
                      defaultValue={data?.chat1}
                      name="chat1"
                      className={`form-control`}
                      type="text"
                      placeholder="Chat 1 (e.g. Discord, Telegram, Slack, Weibo)."
                      required
                    />
                    <div className={style.exIns}>
                      <p>
                        There is data validation for this field. Ex:
                        https://t.me/Cryptocoinsbazar
                      </p>
                    </div>
                  </div>

                  <div className={`${style.textBox}`}>
                    <textarea
                      defaultValue={data?.chats}
                      name="chats"
                      rows={5}
                      className="form-control"
                      placeholder="Chat(s) 2, 3, 4, 5 (e.g. Discord, Telegram, Slack, Weibo).(optional)"
                    ></textarea>
                    <div className={style.exIns}>
                      <p>
                        Insert valid URL(s). If there is more than 1 URL, please
                        separate each entry with a comma.
                      </p>
                    </div>
                  </div>

                  <div>
                    <input
                      defaultValue={data?.linkedin}
                      name="linkedin"
                      className={`form-control`}
                      type="text"
                      placeholder="LinkedIn(optional)"
                    />
                    <div className={style.exIns}>
                      <p>Insert a valid URL.</p>
                    </div>
                  </div>
                  <div>
                    <input
                      defaultValue={data?.mobile_app1}
                      name="mobile_app1"
                      className={`form-control`}
                      type="text"
                      placeholder="Mobile App 1 (e.g. Google Play store, iTunes store)(optional)"
                    />
                    <div className={style.exIns}>
                      <p>Insert a valid URL.</p>
                    </div>
                  </div>

                  <div className={`${style.textBox}`}>
                    <textarea
                      defaultValue={data?.mobile_apps}
                      name="mobile_apps"
                      rows={5}
                      className="form-control"
                      placeholder="Mobile App(s) 2, 3, 4, 5 (e.g. Google Play store, iTunes store)(optional)"
                    ></textarea>
                    <div className={style.exIns}>
                      <p>
                        Insert valid URL(s). If there is more than 1 URL, please
                        separate each entry with a comma.
                      </p>
                    </div>
                  </div>

                  <div>
                    <input
                      defaultValue={data?.circulating_supply}
                      name="circulating_supply"
                      className={`form-control`}
                      type="number"
                      placeholder="Circulating Supply (# of coins that are circulating in the market and in the general publics hands.)"
                      required
                    />
                    <div className={style.exIns}>
                      <p>Insert EXACT number of units (e.g. 21000000).</p>
                    </div>
                  </div>
                  <div>
                    <input
                      defaultValue={data?.total_supply}
                      name="total_supply"
                      className={`form-control`}
                      type="number"
                      placeholder="Total Supply (# of coins in existence right now minus any coins that have been verifiably burned.)(optional)"
                    />
                    <div className={style.exIns}>
                      <p>Insert EXACT number of units (e.g. 21000000).</p>
                    </div>
                  </div>
                  <div>
                    <input
                      defaultValue={data?.max_supply}
                      name="max_supply"
                      className={`form-control`}
                      type="number"
                      placeholder="Max Supply (maximum # of coins that will ever exist in the lifetime of the asset)"
                      required
                    />
                    <div className={style.exIns}>
                      <p>Insert EXACT number of units (e.g. 21000000).</p>
                    </div>
                  </div>
                  <div>
                    <input
                      defaultValue={data?.ICO_start_date}
                      name="ICO_start_date"
                      className={`form-control`}
                      type="text"
                      placeholder="ICO/IEO Start Date(optional)"
                      onFocus={(e) => (e.target.type = "date")}
                      onBlur={(e) => (e.target.type = "text")}
                    />
                  </div>
                  <div>
                    <input
                      defaultValue={data?.ICO_end_date}
                      name="ICO_end_date"
                      className={`form-control`}
                      type="text"
                      placeholder="ICO/IEO End Date(optional)"
                      onFocus={(e) => (e.target.type = "date")}
                      onBlur={(e) => (e.target.type = "text")}
                    />
                  </div>
                  <div>
                    <input
                      defaultValue={data?.launch_price}
                      name="launch_price"
                      className={`form-control`}
                      type="number"
                      placeholder="ICO/IEO/Launch Price(optional)"
                    />
                    <div className={style.exIns}>
                      <p>Insert USD Price</p>
                    </div>
                  </div>
                  <div>
                    <input
                      defaultValue={data?.api_endpoint_ts}
                      name="api_endpoint_ts"
                      className={`form-control`}
                      type="text"
                      placeholder="API endpoint that displays ONLY TOTAL SUPPLY as a NUMERICAL defaultValue (Type NA if not applicable)(optional)"
                    />
                    <div className={style.exIns}>
                      <p>
                        MUST be in this EXACT format -
                        http://chainz.cryptoid.info/grs/api.dws?q=totalcoins.
                        Total Supply refers to the # of coins in existence right
                        now (minus any coins that have been verifiably burned.)
                      </p>
                    </div>
                  </div>
                  <div>
                    <input
                      defaultValue={data?.api_endpoint_cs}
                      name="api_endpoint_cs"
                      className={`form-control`}
                      type="text"
                      placeholder="API endpoint that displays ONLY Circulating Supply as a numerical defaultValue(optional)"
                    />
                    <div className={style.exIns}>
                      <p>
                        MUST be in this EXACT format -
                        http://chainz.cryptoid.info/grs/api.dws?q=circulating.
                        Circulating Supply refers to the # of coins that are
                        circulating in the market and in the general public's
                        hands
                      </p>
                    </div>
                  </div>

                  <div className={`${style.textBox}`}>
                    <textarea
                      defaultValue={data?.list_of_cbc}
                      name="list_of_cbc"
                      rows={5}
                      className="form-control"
                      placeholder="List of CBC-supported exchanges(optional)"
                    ></textarea>
                    <div className={style.exIns}>
                      <p>
                        Enter NA if not applicable. Provide (i) screenshots
                        (e.g. imgur/gyazo) and (ii) URLs that link directly to
                        the market(s)/pair(s). Separate each URL with a comma.
                        See example - https://www.binance.com/en/trade/BTC_USDT
                      </p>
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
                    <label htmlFor="interest_in_cbc_community">
                      [OPTIONAL] Are you interested in CBC Community?
                    </label>
                    <select
                      defaultValue={data?.interest_in_cbc_community}
                      name="interest_in_cbc_community"
                      className={`${style.SearchBox} form-control form-select`}
                      aria-label="Example select with button addon"
                    >
                      <option defaultValue="None">None</option>
                      <option defaultValue="YES">YES</option>
                      <option defaultValue="NO">NO</option>
                    </select>
                    <div className={style.exIns}>
                      <p>
                        Sign up here:
                        https://docs.google.com/presentation/d/18rJnnx6Fyg8rAcUI1-TBd2_XKLiXi4tOYawF6tk4cyw/edit#slide=id.g104420c7055_0_805
                      </p>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="cbc_dexscan_socials">
                      [OPTIONAL] Are you willing to prioritize the sharing of
                      CBC DEXSCAN links in your socials? See
                      https://tinyurl.com/2ntnntey.
                    </label>
                    <select
                      defaultValue={data?.cbc_dexscan_socials}
                      name="cbc_dexscan_socials"
                      className={`${style.SearchBox} form-control form-select`}
                      aria-label="Example select with button addon"
                    >
                      <option defaultValue="None">None</option>
                      <option defaultValue="YES">YES</option>
                      <option defaultValue="NO">NO</option>
                    </select>
                    <div className={style.exIns}>
                      <p>
                        CBC has a Telegram Bot
                        (https://t.me/CoinMarketCapPriceBot) to help you engage
                        your community. It can push hourly price, buy
                        transaction, and even token listing celebration
                        notifications to your group. Feel free to add the bot to
                        your group now so that you can receive listing
                        notifications. With 3M+ monthly visitors,
                        Dexscan(https://coinmarketcap.com/dexscan/) can give
                        your asset far more visibility. Dexscan offers a live
                        chart, pool statistics, security check, and community
                        board functions. The page views and interactions on your
                        Dexscan page are factored into our listing decisions. 8
                        out of 10 applicants are willing to do so. Please see:
                        https://tinyurl.com/2kkoes6u
                      </p>
                    </div>
                  </div>

                  <div className={`form-check ${style.checkBox}`}>
                    <label
                      className="form-check-label"
                      htmlFor="flexCheckDefault"
                    >
                      ICO Page Application(optional)
                    </label>
                    <div>
                      <input
                        className="form-check-input"
                        type="checkbox"
                        defaultValue=""
                        id="flexCheckDefault"
                      />
                      <div className={style.exIns}>
                        <p>
                          If you are keen to be featured on our ICO page, kindly
                          bookmark this page and apply here AFTER you have been
                          listed on CBC -
                          https://docs.google.com/forms/d/e/1FAIpQLSdplHeL6_N63URP0uiAJeA-z8GKfZHzbCOsoGmk6SxqhS1aiQ/viewform
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className={`form-check ${style.checkBox}`}>
                    <label
                      className="form-check-label"
                      htmlFor="flexCheckDefault"
                    >
                      SRD Application
                    </label>
                    <div>
                      <input
                        
                        className="form-check-input"
                        type="checkbox"
                        defaultValue=""
                        id="flexCheckDefault"
                        required
                      />
                      <div className={style.exIns}>
                        <p>
                          Are you an official representative of the project? If
                          so, please sign up for our self-reporting dashboard to
                          manage certain fields on your coin detail pages AFTER
                          this application is complete. Kindly follow the steps
                          outlined here to complete the onboarding process.
                          https://docs.google.com/presentation/d/1p0-EjHE4ELpLZ8kwzP855L5x3uq941oUpCfIYSraa0g/edit#slide=id.g8830a96fa9_0_1349
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className={`form-check ${style.checkBox}`}>
                    <label
                      className="form-check-label"
                      htmlFor="flexCheckDefault"
                    >
                      Public verification post
                    </label>
                    <div>
                      <input
                        
                        className="form-check-input"
                        type="checkbox"
                        defaultValue=""
                        id="flexCheckDefault"
                        required
                      />
                      <div className={style.exIns}>
                        <p>
                          Please follow up your initial application with a
                          public verification post. In order for us to display
                          your contract address and explorer data, please make a
                          public post using one of the accounts (e.g. social
                          media) associated with the URLs found on the project's
                          official website. In the post, mention the (i) ticket
                          number that you received from your CBC application and
                          (ii) CBC Dexscan URL (if available, e.g.
                          https://tinyurl.com/28r22789). Provide the URL to the
                          public post so that the CBC team can verify the
                          information. This would give the team a greater degree
                          of assurance in ascertaining the legitimacy of the
                          request. This would prevent scammers from planting
                          fake contract addresses. In addition, feel free to
                          provide telegram @username of someone who can vouch
                          for the legitimacy of this application.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className={`${style.textBox}`}>
                    <textarea
                      defaultValue={data?.proofs}
                      name="proofs"
                      rows={5}
                      className="form-control"
                      placeholder="Proof/Supporting evidence/documents"
                      required
                    ></textarea>
                    <div className={style.exIns}>
                      <p>
                        Provide proof (e.g. imgur, gyazo) that the request is
                        authentic (e.g. info is reflected on website,
                        announcement thread, twitter page, etc.). Please ensure
                        that the requested updates match what is found on the
                        project’s website/social media accounts. If the request
                        entails changing the project’s website, please explain
                        why the team is unable to get the original URL to
                        redirect to the new website. Type 'NA' if not
                        applicable.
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
                  <button className={style.submitForm} type="button">
                    cancel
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
            Please <Link href={'#'} className={`${style.headerBtn} btn theme-btn`} data-bs-toggle="modal" data-bs-target="#LoginSignUp">
                            <span>Login</span>
                        </Link> to access and
            fill out the form.
          </p>
        </div>
      )}
    </>
  );
}
