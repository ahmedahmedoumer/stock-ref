<template>
  <div class="main-content">
    <breadcumb :page="$t('EditPackage')" :folder="$t('Products')"/>
    <div v-if="isLoading" class="loading_page spinner spinner-primary mr-3"></div>

    <validation-observer ref="Edit_Package" v-if="!isLoading">
      <b-form @submit.prevent="Submit_Package">
        <b-row>
          <b-col md="12" class="mb-2">
            <b-card>
              <b-row>
                <!-- Package Selection -->
                <b-col md="6" class="mb-2">
                  <validation-provider name="Package" :rules="{ required: true}">
                    <b-form-group slot-scope="{ valid, errors }" :label="$t('Package') + ' ' + '*'">
                      <v-select
                        :class="{'is-invalid': !!errors.length}"
                        :state="errors[0] ? false : (valid ? true : null)"
                        v-model="package_id"
                        :reduce="label => label.value"
                        :placeholder="$t('Choose_Package')"
                        :options="packages.map(pkg => ({label: pkg.name + ' (' + pkg.code + ')', value: pkg.id}))"
                        :disabled="true"
                      />
                      <b-form-invalid-feedback>{{ errors[0] }}</b-form-invalid-feedback>
                    </b-form-group>
                  </validation-provider>
                </b-col>
              </b-row>

              <!-- Recipe Products -->
              <b-row class="mt-3">
                <b-col md="10">
                  <h5>{{$t('RecipeProducts')}}</h5>
                  <b-button
                    @click="Add_Recipe"
                    variant="primary"
                    size="sm"
                    class="mb-3"
                  >
                    <i class="i-Add"></i>
                  </b-button>
                </b-col>
              </b-row>

              <b-row>
                <b-col md="10">
                  <table class="table table-bordered" style="max-width: 100%;">
                    <thead>
                      <tr>
                        <th>{{$t('Product')}}</th>
                        <th>{{$t('Quantity')}}</th>
                        <th>{{$t('Action')}}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="(recipe, index) in recipes" :key="index">
                        <td>
                          <v-select
                            v-model="recipe.product_id"
                            :reduce="label => label.value"
                            :placeholder="$t('Choose_Product')"
                            :options="getAvailableProducts(index)"
                          />
                        </td>
                        <td>
                          <b-form-input
                            type="number"
                            step="0.01"
                            min="0.01"
                            v-model.number="recipe.quantity"
                            :placeholder="$t('Quantity')"
                          ></b-form-input>
                        </td>
                        <td>
                          <b-button
                            @click="Remove_Recipe(index)"
                            variant="danger"
                            size="sm"
                            v-b-tooltip.hover
                            :title="$t('Delete')"
                          >
                            <i class="i-Close"></i>
                          </b-button>
                        </td>
                      </tr>
                      <tr v-if="recipes.length === 0">
                        <td colspan="3" class="text-center">{{$t('NoRecipeProducts')}}</td>
                      </tr>
                    </tbody>
                  </table>
                </b-col>
              </b-row>
            </b-card>
          </b-col>

          <b-col md="12" class="mt-3">
            <b-button variant="primary" type="submit" :disabled="SubmitProcessing">
              {{$t('submit')}}
            </b-button>
            <div v-once class="typo__p" v-if="SubmitProcessing">
              <div class="spinner sm spinner-primary mt-3"></div>
            </div>
          </b-col>
        </b-row>
      </b-form>
    </validation-observer>
  </div>
</template>

<script>
import NProgress from "nprogress";

export default {
  metaInfo: {
    title: "Edit Package Recipe"
  },
  data() {
    return {
      isLoading: true,
      SubmitProcessing: false,
      package_id: "",
      packages: [],
      products: [],
      recipes: []
    };
  },
  methods: {
    // Get available products for a specific recipe row (excluding already selected products)
    getAvailableProducts(currentIndex) {
      // Get all selected product IDs except the current row
      const selectedIds = this.recipes
        .map((recipe, index) => index !== currentIndex ? recipe.product_id : null)
        .filter(id => id !== null && id !== "");
      
      // Filter out already selected products
      return this.products
        .filter(prod => !selectedIds.includes(prod.id))
        .map(prod => ({
          label: prod.name + ' (' + prod.code + ')',
          value: prod.id
        }));
    },
    //------------- Submit Validation Update Package
    Submit_Package() {
      this.$refs.Edit_Package.validate().then(success => {
        if (!success) {
          this.makeToast(
            "danger",
            this.$t("Please_fill_the_form_correctly"),
            this.$t("Failed")
          );
        } else {
          if (this.recipes.length === 0) {
            this.makeToast(
              "warning",
              this.$t("Please_add_at_least_one_recipe_product"),
              this.$t("Warning")
            );
            return;
          }
          this.Update_Package();
        }
      });
    },
    //------ Toast
    makeToast(variant, msg, title) {
      this.$root.$bvToast.toast(msg, {
        title: title,
        variant: variant,
        solid: true
      });
    },
    //-------------- Get Elements
    GetElements() {
      axios
        .get("packages/create")
        .then(response => {
          this.products = response.data.products;
          this.Get_Package_Data();
        })
        .catch(response => {
          setTimeout(() => {
            this.isLoading = false;
          }, 500);
          this.makeToast("danger", this.$t("InvalidData"), this.$t("Failed"));
        });
    },
    //-------------- Get Package Data
    Get_Package_Data() {
      axios
        .get("packages/" + this.$route.params.id)
        .then(response => {
          this.package_id = response.data.package.id;
          this.packages = [response.data.package];
          this.recipes = response.data.recipes.map(recipe => ({
            product_id: recipe.product_id,
            quantity: recipe.quantity
          }));
          this.isLoading = false;
        })
        .catch(response => {
          setTimeout(() => {
            this.isLoading = false;
          }, 500);
          this.makeToast("danger", this.$t("InvalidData"), this.$t("Failed"));
        });
    },
    //-------------- Add Recipe
    Add_Recipe() {
      this.recipes.push({
        product_id: "",
        quantity: 1
      });
    },
    //-------------- Remove Recipe
    Remove_Recipe(index) {
      this.recipes.splice(index, 1);
    },
    //------------------------------ Update Package Recipe ------------------------------\\
    Update_Package() {
      NProgress.start();
      NProgress.set(0.1);
      var self = this;
      self.SubmitProcessing = true;

      axios
        .put("packages/" + self.$route.params.id, {
          recipes: self.recipes
        })
        .then(response => {
          NProgress.done();
          self.SubmitProcessing = false;
          this.$router.push({ name: "index_packages" });
          this.makeToast(
            "success",
            this.$t("Successfully_Updated"),
            this.$t("Success")
          );
        })
        .catch(error => {
          NProgress.done();
          this.makeToast("danger", this.$t("InvalidData"), this.$t("Failed"));
          self.SubmitProcessing = false;
        });
    }
  },
  created: function() {
    this.GetElements();
  }
};
</script>

