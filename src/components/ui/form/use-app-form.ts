import { createFormHook } from "@tanstack/react-form";

import { CheckboxField } from "./checkbox-field";
import { fieldContext, formContext } from "./form-context";
import { RadioGroupField } from "./radio-group-field";
import { SelectField } from "./select-field";
import { SubmitButton } from "./submit-button";
import { TextField } from "./text-field";
import { TextareaField } from "./textarea-field";

export const { useAppForm, withForm, withFieldGroup } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: {
    TextField,
    TextareaField,
    SelectField,
    CheckboxField,
    RadioGroupField,
  },
  formComponents: {
    SubmitButton,
  },
});
