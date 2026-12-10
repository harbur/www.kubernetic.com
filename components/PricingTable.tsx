import paymentLinks from "@utils/services/paymentLinks";
import Link from "next/link";
import { useState } from "react";
import { CheckboxIcon, GroupIcon, UserIcon } from "./Icons";

/**
 * Pricing Table section.
 * 
 * Dark like the rest of the site (K-273): two cards on the ground, for desktop and team pricing.
 * 
 * It has a footer with legal details (EUR contains a tooltip, terms-and-policies redirect to policy)
 */
export default function PricingTable() {
  return (
    <>
      <div id="pricing" className="scroll-mt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-24 sm:pb-32">
          <div className="text-center pb-12 sm:pb-16">
            <p className="text-sm font-medium text-primary-hover">Pricing</p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-semibold leading-tight tracking-tight text-ink text-balance">The right price for you</h1>
          </div>
          <div className="grid md:grid-cols-2 gap-6 pb-10">
            <PricingColumnIndividual />
            <PricingColumnTeam />
          </div>
          <div className="text-center text-sm">Prices listed in <span aria-label="Euro" data-balloon-pos="up" className="border-b border-white/30 border-dotted">EUR</span>. Taxes may apply. By using Kubernetic you agree to our <a rel="noreferrer" target="_blank" href="https://harbur.io/privacy" className="text-muted hover:text-ink border-b border-white/30 border-dotted transition-colors">terms and policies</a>.</div>
        </div>
      </div >
    </>
  )
}

/**
 * Pricing Column for Desktop License.
 */
function PricingColumnIndividual() {
  return (
    <div className="flex flex-col rounded-xl border border-line bg-raised divide-y divide-line">
      <PricingHeader title="Kubernetic Desktop" subtitle="A license for your machine" icon={<UserIcon />} />
      <div className="flex-1">
        <p className="px-6 pt-6 pb-2 text-3xl font-semibold tracking-tight text-ink">€ 60 / year</p>
        <ul className="px-6 pt-4 pb-2">
          <PricingListItem
            title="The Desktop Client app"
            subtitle="The best companion to extend your CLI tooling with a Desktop UI." />
          <PricingListItem
            title="One year of app updates"
            subtitle="Stay up to date with new features and improvements." />
          <PricingListItem
            title="Multi-OS License"
            subtitle="Use your personal license on multiple machines at the same time." />
          <PricingListItem
            title="Unlimited Namespaces"
            subtitle="Split and manage your cluster(s) as you wish with multiple namespaces." />
          <PricingListItem
            title="Unlimited Clusters"
            subtitle="Use Kubernetic to manage one, five or thousands of clusters." />
          <PricingListItem
            title="Helm integration"
            subtitle="Use Kubernetic to manage helm charts and releases." />
        </ul>
      </div>
      <div className="p-6">
        <BuyDesktopButton />
      </div>
    </div>
  )
}

/**
 * Pricing column for Team License.
 */
function PricingColumnTeam() {
  return (
    <div className="flex flex-col rounded-xl border border-line bg-raised divide-y divide-line">
      <PricingHeader title="Kubernetic Team" subtitle="A subscription for the whole team" icon={<GroupIcon />} />
      <div className="flex-1">
        <p className="px-6 pt-6 pb-2 text-3xl font-semibold tracking-tight text-ink">€ 8 per user / monthly</p>
        <ul className="px-6 pt-4 pb-2">
          <PricingListItem
            title="On-premise deployment"
            subtitle="Kubernetic is deployed on-premise as web application." />
          <PricingListItem
            title="Single Sign On"
            subtitle="Support of Single Sign On." />
          <PricingListItem
            title="Multiple Users"
            subtitle="License seats can be assigned to users to grant access for sign-in." />
          <PricingListItem
            title="Unlimited Namespaces"
            subtitle="Split and manage your cluster(s) as you wish with multiple namespaces." />
          <PricingListItem
            title="Unlimited Clusters"
            subtitle="Use Kubernetic to manage one, five or thousands of clusters." />
          <PricingListItem
            title="Helm integration"
            subtitle="Use Kubernetic to manage helm charts and releases." />
          <PricingListItem
            title="Operators integration"
            subtitle="Install and manage day-2 operations of operators to your clusters." />
          <PricingListItem
            title="ArgoCD integration"
            subtitle="Perform GitOps Continuous Delivery (CD) using ArgoCD applications." />
          <PricingListItem
            title="TektonCD integration"
            subtitle="Continuously Build (CI) your apps using TektonCD Pipelines." />
        </ul>
      </div>
      <div className="p-6">
        <PricingButton to="/team/trial" title="Start a 30-day trial" />
      </div>
    </div>
  )
}

/**
 * Header on a Pricing table column.
 * 
 * @param title The main text.
 * @param subtitle A subtitle description.
 * @param icon An descriptive icon to the right side.
 */
type PricingHeaderProps = { title: string, subtitle: string, icon: any }
function PricingHeader({ title, subtitle, icon }: PricingHeaderProps) {
  return (
    <div className="flex items-center gap-4 px-6 py-8">
      <div className="grow">
        <h2 className="text-xl font-semibold leading-tight tracking-tight text-ink">{title}</h2>
        <p className="mt-1 text-base">{subtitle}</p>
      </div>
      <div className="h-10 w-10 shrink-0 text-primary-hover">
        {icon}
      </div>
    </div>
  )
}

/**
 * List item on a Pricing table column.
 *
 * @param title The main text.
 * @param subtitle A subtitle description.
 */
type PricingListItemProps = { title: string, subtitle: string }
function PricingListItem({ title, subtitle }: PricingListItemProps) {
  return (
    <li className="pb-4 pl-8 relative">
      <CheckboxIcon /> <span className="font-medium text-ink">{title}</span><br />
      <span className="text-sm">{subtitle}</span>
    </li>
  )
}

/** The site's primary button (the landing page's Download), stretched to the card. */
const BUTTON = "flex w-full items-center justify-center rounded-lg bg-primary hover:bg-primary-hover px-4 py-3 font-semibold text-white hover:text-white transition-colors"

/**
 * Pricing button on a Pricing table column.
 * 
 * Button is stretched to fit screen.
 * 
 * TODO: analytics label and to link.
 * 
 * @param title The main text.
 */
type PricingButtonProps = { to: string, title: string }
function PricingButton({ to, title }: PricingButtonProps) {
  return (
    <Link href={to} className={BUTTON}>
      <span>{title}</span>
    </Link>
  )
}

/**
 * Buy button for the Desktop license.
 *
 * It goes straight to Stripe, through the product's Payment Link. There is no
 * form in front of it and no round trip to our server: quantity, name, billing
 * address, VAT id and the tax that follows from them are all collected on
 * Stripe's own page, which means one fewer step to abandon and one fewer place
 * for our idea of the buyer to disagree with Stripe's.
 *
 * The click is reported to Plausible before the redirect, and the button stays
 * disabled while the page hands over.
 */
function BuyDesktopButton() {
  const [clicked, setClicked] = useState(false)
  const [error, setError] = useState("")

  function buy() {
    setClicked(true)
    setError("")
    try {
      paymentLinks.startCheckout("desktop")
    } catch (e: any) {
      setError(e?.message ?? "Something went wrong, please try again.")
      setClicked(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={buy}
        disabled={clicked}
        className={`${BUTTON} cursor-pointer disabled:opacity-60 disabled:cursor-default`}
      >
        <span>{clicked ? "Redirecting to checkout..." : "Buy Desktop License"}</span>
      </button>
      {error && <p className="pt-2 text-sm text-red-400">{error}</p>}
    </>
  )
}
