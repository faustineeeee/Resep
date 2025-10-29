<template>
  <div class="container-fluid py-5" style="background-color: #f5f5f5">
    <div style="background-color: #ffffff" class="p-5 m-auto signup-form">
      <div class="text-center">
        <img src="../../assets/images/Vector.png" alt="Logo" />
        <h2 class="mt-4">Create your account</h2>
        <p>Enter your details to use all the app features.</p>
      </div>
      <form class="mt-3">
        <div class="row">
          <div class="col-md-6"> 
            <base-input type="text" identity="firstname" placeholder="Ex:Jack" label="Firstname"></base-input>
          </div>
          <div class="col-md-6">
            <base-input type="text" identity="lastname" placeholder="Ex: Daniel" label="Lastname"></base-input>
          </div>
        </div>
        <div class="my-4">
          <base-input type="text" identity="username" placeholder="Your username" label="Username"></base-input>
        </div>
        <div class="my-4">
          <base-input type="text" identity="email" placeholder="Your email address" label="Lastname"></base-input>
        </div>
        <div class="my-4"><base-input type="text" identity="password" placeholder="Your password" label="Password"></base-input></div>
        <div class="my-4">
          <base-input type="text" identity="confirmationPassword" placeholder="Same with password" label="Confirmation Password"></base-input>
          <base-input type="file" identity="recipeImage" label="Profile Photo" isImage="true">
            <div class="border pt-q mt-2 rounded-circle">
              <img src="../../assets/images/Logo.png" class="rounded-circle" width="140" height="150" style="object-fit:cover" />
              <!-- <div -->
            </div>
          </base-input>
        </div>
      </form>
      <div class="text-center mt-4">
        <p class="fw-semibold">
          Already have account?<span style="color: #4c4ddc"
            ><a class="text-decoration-none"> Login</a></span
          >
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
  import BaseInput from '../ui/BaseInput.vue'
</script>