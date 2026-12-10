import Footer from '@components/Footer'
import { HeaderSolid } from '@components/Header'
import Layout from '@components/layouts/Layout'
import PricingTable from '@components/PricingTable'
import React from 'react'

function pricing() {
    return (
        <Layout title="The Kubernetes Desktop Client">
            <div className="min-h-screen bg-ground text-muted antialiased">
                <HeaderSolid />
                <PricingTable />
                <Footer />
            </div>
        </Layout>
    )
}

export default pricing
