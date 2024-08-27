import {
  ChevronRightIcon,
  ChevronDownIcon,
  CreditCardIcon,
  TagIcon,
} from "@heroicons/react/24/outline";
import NavMenu from "../../components/navbar";
import Footer from "../../components/footer";

export default function Checkout() {
  return (
    <>
      <NavMenu />
      <div className="md:container md:mx-auto bg-white mt-6 mb-1">
        <div className="flex items-center justify-start content-center">
          <a href="#" className="opacity-60 pr-2">
            Home
          </a>
          <ChevronRightIcon className="size-6 opacity-60 pr-2" />
          <a href="#" className="opacity-60 pr-2">
            Cart
          </a>
          <ChevronRightIcon className="size-6 opacity-60 pr-2" />
          <a href="#">Checkout</a>
        </div>
        <div className="mt-6">
          <h1>Checkout</h1>
        </div>
        <div className="p-14 flex items-start justify-between content-center lg-max:flex-wrap">
          <div className="border-solid border-2 border-gray-300 w-full lg:mr-36 lg-max:mb-14">
            <form action="#" method="#" className="p-6">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="joylawson@gmail.com"
                className="border-solid rounded-lg border-2 border-gray-300 w-full h-10 pr-5 pl-3 mb-4"
                required
              />
              <label htmlFor="tel">Phone number</label>
              <input
                type="tel"
                name="tel"
                id="tel"
                placeholder="(201) 830-8210"
                className="border-solid rounded-lg border-2 border-gray-300 w-full h-10 pr-5 pl-3 mb-4"
                required
              />
              <div className="grid gap-x-3.5 grid-cols-2 mb-4">
                <div>
                  <label htmlFor="method">Payment method</label>
                </div>
                <div className="text-right mr-1">
                  <label htmlFor="#">
                    <a
                      href="#"
                      data-dialog-target="sign-in-dialog"
                      className="font-bold underline underline-offset-4"
                    >
                      + Add new
                    </a>
                  </label>
                </div>
                <div
                  role="button"
                  className="flex items-center w-full p-0 leading-tight transition-all rounded-lg outline-none text-start hover:bg-blue-gray-50 hover:bg-opacity-80 hover:text-blue-gray-900 focus:bg-blue-gray-50 focus:bg-opacity-80 focus:text-blue-gray-900 active:bg-blue-gray-50 active:bg-opacity-80 active:text-blue-gray-900 border-solid border-2 border-gray-300"
                >
                  <label
                    htmlFor="horizontal-list-1"
                    className="flex items-center w-full px-3 py-2 cursor-pointer"
                  >
                    <div className="grid mr-3 place-items-center">
                      <div className="inline-flex items-center">
                        <label
                          className="relative flex items-center p-0 rounded-full cursor-pointer"
                          htmlFor="horizontal-list-1"
                        >
                          <input
                            name="horizontal-list"
                            id="horizontal-list-1"
                            type="radio"
                            className="before:content[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-full border border-blue-gray-200 text-gray-900 transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity checked:border-gray-900 checked:before:bg-gray-900 hover:before:opacity-0"
                            checked
                          />
                          <span className="absolute text-gray-900 transition-opacity opacity-0 pointer-events-none top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 peer-checked:opacity-100">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-3.5 w-3.5"
                              viewBox="0 0 16 16"
                              fill="currentColor"
                            >
                              <circle
                                data-name="ellipse"
                                cx="8"
                                cy="8"
                                r="8"
                              ></circle>
                            </svg>
                          </span>
                        </label>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 w-full items-center">
                      <div>
                        <label
                          htmlFor="horizontal-list-1"
                          className="label-1 cursor-pointer"
                        >
                          **** 8304
                        </label>
                        <div className="flex text-gray-600">
                          <p className="mr-2">Visa</p>
                          <li></li>
                          <p className="-ml-1.5">Edit</p>
                        </div>
                      </div>
                      <div className="xl:ml-5 lg:ml-2">
                        <CreditCardIcon className="xl:w-12 lg:w-10" />
                      </div>
                    </div>
                  </label>
                </div>
                <div
                  role="button"
                  className="flex items-center w-full p-0 leading-tight transition-all rounded-lg outline-none text-start hover:bg-blue-gray-50 hover:bg-opacity-80 hover:text-blue-gray-900 focus:bg-blue-gray-50 focus:bg-opacity-80 focus:text-blue-gray-900 active:bg-blue-gray-50 active:bg-opacity-80 active:text-blue-gray-900 border-solid border-2 border-gray-300"
                >
                  <label
                    htmlFor="horizontal-list-2"
                    className="flex items-center w-full px-3 py-2 cursor-pointer"
                  >
                    <div className="grid mr-3 place-items-center">
                      <div className="inline-flex items-center">
                        <label
                          className="relative flex items-center p-0 rounded-full cursor-pointer"
                          htmlFor="horizontal-list-2"
                        >
                          <input
                            name="horizontal-list"
                            id="horizontal-list-2"
                            type="radio"
                            className="before:content[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-full border border-blue-gray-200 text-gray-900 transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity checked:border-gray-900 checked:before:bg-gray-900 hover:before:opacity-0"
                          />
                          <span className="absolute text-gray-900 transition-opacity opacity-0 pointer-events-none top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 peer-checked:opacity-100">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-3.5 w-3.5"
                              viewBox="0 0 16 16"
                              fill="currentColor"
                            >
                              <circle
                                data-name="ellipse"
                                cx="8"
                                cy="8"
                                r="8"
                              ></circle>
                            </svg>
                          </span>
                        </label>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 w-full items-center">
                      <div>
                        <label
                          htmlFor="horizontal-list-2"
                          className="label-1 cursor-pointer"
                        >
                          **** 8304
                        </label>
                        <div className="flex text-gray-600">
                          <p className="mr-2">Visa</p>
                          <li></li>
                          <p className="-ml-1.5">Edit</p>
                        </div>
                      </div>
                      <div className="xl:ml-5 lg:ml-2">
                        <CreditCardIcon className="xl:w-12 lg:w-10" />
                      </div>
                    </div>
                  </label>
                </div>
              </div>
              <label htmlFor="name">Name</label>
              <input
                type="text"
                name="name"
                id="name"
                placeholder="Ex. Jane Cooper"
                className="border-solid rounded-lg border-2 border-gray-300 w-full h-10 pr-5 pl-3 mb-4"
                required
              />
              <label htmlFor="address">Billing address</label>
              <div className="relative w-full">
                <select
                  name="address"
                  id="address"
                  className="border-solid rounded-lg border-2 border-gray-300 w-full appearance-none cursor-pointer h-10 pr-5 pl-3 mb-4"
                  required
                >
                  <option value="US" selected>
                    United States
                  </option>
                  <option value="UK">United Kingdom</option>
                  <option value="CA">Canada</option>
                  <option value="AU">Australia</option>
                  <option value="IN">India</option>
                  {/* Add more options as needed */}
                </select>
                <ChevronDownIcon className="h-5 w-5 ml-1 absolute top-2.5 right-2.5 text-black pointer-events-none" />
              </div>
              <div className="grid gap-6 grid-cols-2">
                <div>
                  <label htmlFor="zip">Zip code</label>
                  <input
                    type="text"
                    name="zip"
                    id="zip"
                    placeholder="Ex. 73923"
                    className="border-solid rounded-lg border-2 border-gray-300 w-full h-10 pr-5 pl-3 mb-4"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="city">City</label>
                  <input
                    type="text"
                    name="city"
                    id="city"
                    placeholder="Ex. New York"
                    className="border-solid rounded-lg border-2 border-gray-300 w-full h-10 pr-5 pl-3 mb-4"
                    required
                  />
                </div>
              </div>
              <div className="inline-flex items-center mb-4">
                <label
                  className="relative -ml-2.5 flex cursor-pointer items-center rounded-full p-3"
                  htmlFor="remember"
                >
                  <input
                    type="checkbox"
                    className="before:content[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-md border border-blue-gray-900 transition-all checked:border-blue-gray-900 checked:bg-blue-gray-900 checked:before:bg-gray-900 hover:before:opacity-10"
                    id="remember"
                  />
                  <span className="absolute text-white transition-opacity opacity-0 pointer-events-none top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 peer-checked:opacity-100">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3.5 w-3.5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="1"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </span>
                </label>
                <label
                  className="mt-px font-light text-gray-600 cursor-pointer select-none"
                  htmlFor="remember"
                >
                  <p className="flex items-center text-base font-medium leading-normal text-gray-700">
                    Billing address is same as shipping
                  </p>
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="submit"
                  value="Pay $467.00"
                  className="bg-blue-gray-900 text-white border-solid rounded-full w-full h-11 transition duration-300 ease-out hover:bg-gray-900 cursor-pointer"
                />
              </div>
            </form>
          </div>
          <div className="border-solid rounded-2xl border-2 border-gray-300 w-full">
            <div className="py-3 px-5 mb-1">
              <p className="text-xl font-extrabold">Order Summary</p>
              <div className="divide-y divide-gray-300 mt-5">
                <div className="grid gap-4 grid-cols-2">
                  <div className="text-left text-gray-600 order font-normal">
                    Subtotal
                  </div>
                  <div className="text-right order font-bold">$565</div>
                  <div className="text-left text-gray-600 order font-normal">
                    Discount (-20%)
                  </div>
                  <div className="text-right order font-bold text-red-700">
                    -$113
                  </div>
                  <div className="text-left text-gray-600 order font-normal">
                    Delivery Fee
                  </div>
                  <div className="text-right order font-bold">$15</div>
                </div>
                <div className="grid mt-5 pt-5 grid-cols-2">
                  <div className="text-left order">Total</div>
                  <div className="text-right font-satoshi font-black text-2xl">
                    $467
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between content-center w-full mt-6">
                <div className="relative flex items-center w-3/4 mr-4">
                  <TagIcon className="w-6 h-5 absolute ml-3 text-gray-500" />
                  <input
                    type="text"
                    name="promo"
                    id="promo"
                    placeholder="Add promo code"
                    className="bg-gray-300 placeholder-gray-500 rounded-full w-full h-11 pr-5 pl-11"
                  />
                </div>
                <button className="bg-black text-white border-solid rounded-full w-1/4 h-11 transition duration-300 ease-out hover:bg-gray-900">
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
