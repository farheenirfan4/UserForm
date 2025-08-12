<template>
  <v-container class="d-flex justify-center align-center fill-height pt-16" style="font-family: 'Inter', sans-serif;">
    <v-card width="800" class="pa-4 pb-4" elevation="8" rounded="lg">
      <v-card-title class="text-h5 text-center font-weight-bold">
        User Information
      </v-card-title>

      <v-form @submit.prevent="submitForm" ref="formRef">
        <v-row dense>
          <v-col cols="12" md="6" v-if="isVisible('username')">
            <v-text-field v-model="form.username" label="Username" variant="outlined" class="custom-border"/>
          </v-col>

          <v-col cols="12" md="6" v-if="isVisible('avatarId')">
            <v-text-field v-model.number="form.avatarId" label="Avatar ID" type="number" variant="outlined" />
          </v-col>

          <v-col cols="12" md="6" v-if="isVisible('groupId')">
  <v-select
    v-model="form.groupId"
    :items="groupOptions"
    label="Group ID"
    variant="outlined"
    
  />
</v-col>



          <v-col cols="12" md="6" v-if="isVisible('email')">
            <v-text-field v-model="form.email" label="Email" type="email" variant="outlined" />
          </v-col>

          <v-col cols="12" md="6" v-if="isVisible('password')">
            <v-text-field v-model="form.password" label="Password" type="password" variant="outlined" />
          </v-col>

          <v-col cols="12" md="6" v-if="isVisible('deviceId')">
            <v-text-field v-model="form.deviceId" label="Device ID" variant="outlined" />
          </v-col>

          <v-col cols="12" md="6" v-if="isVisible('score')">
            <v-text-field v-model.number="form.score" label="Score" type="number" variant="outlined"/>
          </v-col>


          <v-col cols="12" md="6" v-if="isVisible('xp')">
            <v-text-field v-model.number="form.xp" label="XP" type="number" variant="outlined" />
          </v-col>

          <v-col cols="12" md="6" v-if="isVisible('level')">
            <v-text-field v-model.number="form.level" label="Level" type="number" variant="outlined"/>
          </v-col>

          <v-col cols="12" md="6" v-if="isVisible('winRatio')">
            <v-text-field v-model.number="form.winRatio" label="Win Ratio" type="number" variant="outlined" />
          </v-col>

          <v-col cols="12" v-if="isVisible('isBot')">
            <v-switch v-model="form.isBot" label="Is Bot?" color="green" />
          </v-col>
        </v-row>

       <v-row justify="center" class="mt-0">
        <v-col cols="auto">
       <v-btn
         type="submit"
         class="custom-hover text-white"
         elevation="3"
         rounded="lg"
         style="min-width: 180px;"
         >
  Create User
</v-btn>


      </v-col>
</v-row>


        <div v-if="errorMessages.length" class="text-red mt-4">
         <div v-for="(err, index) in errorMessages" :key="index">
           • {{ err.message }}
         </div>
      </div>

      </v-form>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { error } from 'ajv/dist/vocabularies/applicator/dependencies';
import { ref } from 'vue';
import { useValidator } from '../composables/useValidator';

import { roleFieldMap } from '../utils/roleFieldMap'

const formRef = ref();
const errorMessages = ref<any[]>([]);
const props = withDefaults(defineProps<{ role: keyof typeof roleFieldMap }>(), {
  role: 'admin',  // or any valid role you want as fallback
})

const groupOptions = ['team1', 'team2', 'team3', 'team4'];



//const form = ref({ username: '', email: '',deviceId:'',avatarId:'',groupId:'',level:'',xp:'',score:'',isBot:'' }) // Fill all


const form = ref({
  username: '',
  avatarId: 0,
  groupId: '',
  email: '',
  password: '',
  deviceId: '',
  score: 0,
  xp: 1,
  level: 0,
  isBot: false,
  winRatio: 0,
});

const isVisible = (field: string) => {
  const fields = roleFieldMap[props.role];
  return Array.isArray(fields) && fields.includes(field);
};
console.log("Role prop:", props.role);


function submitForm() {
  const result = useValidator(form.value);

  if (!result.valid) {
    console.log("Validation errors:", result.errors);
    errorMessages.value = result.errors || [];
    return;
  }

  
  console.log("Validated form Data:", form.value);
  alert("User created successfully!");

  // Reset form
  form.value = {
    username: '',
    avatarId: 0,
    groupId: '',
    email: '',
    password: '',
    deviceId: '',
    score: 0,
    xp: 1,
    level: 0,
    isBot: false,
    winRatio: 0,
  };
  errorMessages.value = [];
  formRef.value?.resetValidation?.();
}



</script>

<style scoped>
.custom-hover {
  background-color: black;
  transition: all 0.3s ease;
}
.custom-hover:hover {
  background-color: #1a1a1a;
  transform: translateY(-6px);
}
</style>
