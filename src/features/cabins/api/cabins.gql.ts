export const CABINS_QUERY = /* GraphQL */ `
  query Cabins($query: CabinQueryInput) {
    cabins(query: $query) {
      data {
        id
        name
        maxCapacity
        regularPrice
        discount
        image
        description
        ratingAvg
        ratingCount
      }
      meta {
        total
        page
        limit
        totalPages
      }
    }
  }
`;

export const CABIN_QUERY = /* GraphQL */ `
  query Cabin($id: ID!) {
    cabin(id: $id) {
      id
      name
      maxCapacity
      regularPrice
      discount
      image
      description
      ratingAvg
      ratingCount
    }
  }
`;

export const CREATE_CABIN_MUTATION = /* GraphQL */ `
  mutation CreateCabin($input: CreateCabinInput!) {
    createCabin(input: $input) {
      id
      name
      maxCapacity
      regularPrice
      discount
      image
      description
      ratingAvg
      ratingCount
    }
  }
`;

export const UPDATE_CABIN_MUTATION = /* GraphQL */ `
  mutation UpdateCabin($id: ID!, $input: UpdateCabinInput!) {
    updateCabin(id: $id, input: $input) {
      id
      name
      maxCapacity
      regularPrice
      discount
      image
      description
    }
  }
`;

export const DELETE_CABIN_MUTATION = /* GraphQL */ `
  mutation RemoveCabin($id: ID!) {
    removeCabin(id: $id)
  }
`;

export const UPLOAD_CABIN_IMAGE_MUTATION = /* GraphQL */ `
  mutation UploadCabinImage($file: Upload!) {
    uploadCabinImage(file: $file) {
      url
      publicId
      folder
    }
  }
`;
