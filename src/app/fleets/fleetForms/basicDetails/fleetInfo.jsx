import React from "react";
import { Field, Label } from '../../../../components/fieldset'
import { Input } from '../../../../components/input'

const FleetInformation = () => {
    return (
        <>
            <div className="flex gap-4">
                <div className="w-1/2">
                    <Field>
                    <Label>First Name</Label>
                    <Input type="text" />
                    </Field>
                </div>
                <div className="w-1/2">
                    <Field>
                    <Label>Last Name</Label>
                    <Input type="text" />
                    </Field>
                </div>
            </div>
        </>
    )
} 

export default FleetInformation;